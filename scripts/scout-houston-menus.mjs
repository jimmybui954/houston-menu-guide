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

  // Resolve full file URL so tsx always finds src/data/houstonMenus.ts regardless of folder depth
  const menuFileUrl = pathToFileURL(path.resolve(MENU_FILE)).href;
  const dumpScript = `
    import * as mod from ${JSON.stringify(menuFileUrl)};
    const arr = Object.values(mod).find(v => Array.isArray(v)) || [];
    console.log(JSON.stringify(arr));
  `;

  const tmpFile = path.resolve("scripts/.tmp-read.mts");
  fs.writeFileSync(tmpFile, dumpScript);
  let parsedExisting = [];
  try {
    const stdout = execSync(`npx --yes tsx ${JSON.stringify(tmpFile)}`, { encoding: "utf8" });
    parsedExisting = JSON.parse(stdout.trim());
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }

  const existing = parsedExisting.filter(m => !m.isPlaceholder);
  const existingNames = existing.map(m => m.name.toLowerCase());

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

  const host = "https://googleapis.com";
  const endpoint = `https://${host}/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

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
  const arrayRegex = /(export const \w*Menu\w*[^=]*=\s*)\[[\s\S]*?\];/i;
  if (!arrayRegex.test(currentTs)) {
    throw new Error(`Could not find exported menu array in ${MENU_FILE}.`);
  }

  const updatedTs = currentTs.replace(arrayRegex, `$1${JSON.stringify(combined, null, 2)};`);
  fs.writeFileSync(MENU_FILE, updatedTs);

  console.log(`Added ${newMenus.length} new restaurants. Total saved: ${combined.length}.`);
}

run();
