import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execSync } from "node:child_process";

const API_KEY = process.env.GEMINI_API_KEY;
const MENU_FILE = "src/data/houstonMenus.ts";
const QUEUE_FILE = "scripts/restaurant-queue.json";
const BATCH_SIZE = 3;

async function run() {
  if (!API_KEY) throw new Error("GEMINI_API_KEY secret is missing.");

  const menuFileUrl = pathToFileURL(path.resolve(MENU_FILE)).href;
  const dumpScript = `
    import * as mod from ${JSON.stringify(menuFileUrl)};
    const entry = Object.entries(mod).find(
      ([, v]) => Array.isArray(v) && v.length > 0 && v[0] && typeof v[0] === "object" && "address" in v[0]
    );
    if (!entry) {
      throw new Error("Could not locate restaurant array in ${MENU_FILE}. Found exports: " + Object.keys(mod).join(", "));
    }
    console.log(JSON.stringify({ exportName: entry[0], items: entry[1] }));
  `;

  const tmpFile = path.resolve("scripts/.tmp-read.mts");
  fs.writeFileSync(tmpFile, dumpScript);
  let exportName = "";
  let parsedExisting = [];
  try {
    const stdout = execSync(`npx --yes tsx ${JSON.stringify(tmpFile)}`, { encoding: "utf8" });
    const parsed = JSON.parse(stdout.trim());
    exportName = parsed.exportName;
    parsedExisting = parsed.items;
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }

  const getName = (m) => {
    if (!m || !m.name) return "";
    return typeof m.name === "string" ? m.name : (m.name.en || Object.values(m.name)[0] || "");
  };

  const existing = parsedExisting.filter(m => m && !m.isPlaceholder);
  const existingNames = existing.map(m => getName(m).toLowerCase()).filter(Boolean);

  const queue = JSON.parse(fs.readFileSync(QUEUE_FILE, "utf8"));
  const nextBatch = queue
    .filter(entry => {
      const restaurantName = entry.split(",")[0].trim().toLowerCase();
      return !existingNames.some(saved => saved.includes(restaurantName) || restaurantName.includes(saved));
    })
    .slice(0, BATCH_SIZE);

  if (nextBatch.length === 0) {
    console.log("All restaurants in scripts/restaurant-queue.json have already been scouted!");
    return;
  }

  const sampleShape = parsedExisting[0] || {};
  const today = new Date().toISOString().slice(0, 10);
  const prompt = `
Find verified menu items, prices, opening hours, address, and phone number for these Houston, TX restaurants from their official websites or direct ordering pages:
${nextBatch.map((r, i) => `${i + 1}. ${r}`).join("\n")}

Return ONLY a valid raw JSON array (no markdown fences) matching the exact property structure of this template (translate category names, dish names, and descriptions into English, Spanish, Simplified Chinese, Vietnamese, and Tagalog):
${JSON.stringify([{ ...sampleShape, isPlaceholder: false, lastVerified: today }], null, 2)}

Rules:
- Keep every property key and nested structure identical to the template above.
- Set "isPlaceholder": false and "lastVerified": "${today}".
- Never guess or invent prices, descriptions, or hours. Use null for missing prices and "" for missing descriptions.
`;

  const host = ["generativelanguage", "googleapis", "com"].join(".");
  const endpoint = `https://${host}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" }
    })
  });

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error("Gemini API error: " + JSON.stringify(data));

  const newMenus = JSON.parse(rawText);
  const combined = [...existing, ...newMenus];

  const currentTs = fs.readFileSync(MENU_FILE, "utf8");
  const arrayRegex = new RegExp(`(export const ${exportName}[^=]*=\\s*)\\[[\\s\\S]*?\\];`);
  if (!arrayRegex.test(currentTs)) {
    throw new Error(`Could not find export const ${exportName} in ${MENU_FILE}.`);
  }

  const updatedTs = currentTs.replace(arrayRegex, `$1${JSON.stringify(combined, null, 2)};`);
  fs.writeFileSync(MENU_FILE, updatedTs);

  console.log(`Updated ${exportName} in ${MENU_FILE}. Added ${newMenus.length} new restaurants (total: ${combined.length}).`);
}

run();
