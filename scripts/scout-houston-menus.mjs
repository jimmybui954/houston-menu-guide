import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execSync } from "node:child_process";

const API_KEY = process.env.GEMINI_API_KEY;
const MENU_FILE = "src/data/houstonMenus.ts";
const QUEUE_FILE = "scripts/restaurant-queue.json";
const BATCH_SIZE = 1;          // 1 restaurant per run guarantees the full menu never truncates
const REFRESH_DAYS = 30;       // Re-verify menus every 30 days
const MIN_COMPLETE_ITEMS = 8;  // Re-scout any partial menu with fewer than 8 items

async function run() {
  if (!API_KEY) throw new Error("GEMINI_API_KEY secret is missing.");

  const menuFileUrl = pathToFileURL(path.resolve(MENU_FILE)).href;
  const dumpScript = `
    import * as mod from ${JSON.stringify(menuFileUrl)};
    const entry = Object.entries(mod).find(
      ([, v]) => Array.isArray(v) && v.length > 0 && v[0] && typeof v[0] === "object" && "address" in v[0]
    );
    if (!entry) {
      throw new Error("Could not locate restaurant array in ${MENU_FILE}.");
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

  const countDishes = (m) =>
    Array.isArray(m?.categories)
      ? m.categories.reduce((sum, c) => sum + (Array.isArray(c?.items) ? c.items.length : 0), 0)
      : 0;

  const isFreshAndComplete = (m) => {
    if (!m || m.isPlaceholder) return false;
    if (countDishes(m) < MIN_COMPLETE_ITEMS) return false;
    if (!m.lastVerified) return false;
    const ageDays = (Date.now() - new Date(m.lastVerified).getTime()) / (1000 * 60 * 60 * 24);
    return ageDays < REFRESH_DAYS;
  };

  const existing = parsedExisting.filter(m => m && !m.isPlaceholder);
  const freshNames = existing.filter(isFreshAndComplete).map(m => getName(m).toLowerCase()).filter(Boolean);

  const queue = JSON.parse(fs.readFileSync(QUEUE_FILE, "utf8"));
  const nextBatch = queue
    .filter(entry => {
      const restaurantName = entry.split(",")[0].trim().toLowerCase();
      return !freshNames.some(saved => saved.includes(restaurantName) || restaurantName.includes(saved));
    })
    .slice(0, BATCH_SIZE);

  if (nextBatch.length === 0) {
    console.log("All restaurants in scripts/restaurant-queue.json have complete, up-to-date menus!");
    return;
  }

  const sampleShape = parsedExisting[0] || {};
  const today = new Date().toISOString().slice(0, 10);
  const prompt = `
Use Google Search to find the COMPLETE, FULL menu (every single category such as Appetizers, Soups, Entrees, Noodles/Rice, Sides, Drinks, Desserts, and ALL listed dishes with exact prices), plus verified opening hours, street address, phone number, and official menu URL for this Houston, TX restaurant:
${nextBatch[0]}

Return ONLY a valid raw JSON array (no markdown fences, no commentary) matching the exact property keys of this template:
${JSON.stringify([{ ...sampleShape, isPlaceholder: false, lastVerified: today }], null, 2)}

Strict Rules:
1. FULL MENU: Extract EVERY real category and EVERY real dish from the restaurant's official website or direct ordering page (Toast, Square, Clover, etc.). Do not stop after 1 or 5 items—include the full menu.
2. 5-LANGUAGE TRANSLATION: Translate every category name, dish name, description, and "imageAlt" into all 5 keys: "en", "es", "zh-CN", "vi", and "tl".
3. FOOD PHOTOS & WCAG ALT TEXT: For each dish, include "imageUrl" ONLY if a direct, verified dish photo URL exists on the restaurant's official site/ordering page (otherwise set "imageUrl": null—never invent broken URLs). Always include concise, descriptive WCAG-compliant "imageAlt" text describing the dish (or "" if decorative/no photo).
4. ACCURACY: Never guess or estimate prices, dishes, or hours. Use null for missing prices and "" for missing descriptions. Set "isPlaceholder": false and "lastVerified": "${today}".
`;

  const host = ["generativelanguage", "googleapis", "com"].join(".");
  const endpoint = `https://${host}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    tools: [{ googleSearch: {} }],
    generationConfig: {
      responseMimeType: "application/json",
      maxOutputTokens: 65536
    }
  };

  let res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  // Fallback without Search tool if free-tier API key restricts grounding on this model
  if (!res.ok) {
    delete body.tools;
    res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
  }

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
  const cleanedJson = rawText.replace(/```json|```/gi, "").trim();
  if (!cleanedJson) throw new Error("Gemini API error: " + JSON.stringify(data));

  const newMenus = JSON.parse(cleanedJson);
  const newNames = newMenus.map(m => getName(m).toLowerCase()).filter(Boolean);

  const keptExisting = existing.filter(m => {
    const saved = getName(m).toLowerCase();
    return !newNames.some(n => saved.includes(n) || n.includes(saved));
  });
  const combined = [...keptExisting, ...newMenus];

  const currentTs = fs.readFileSync(MENU_FILE, "utf8");
  const arrayRegex = new RegExp(`(export const ${exportName}[^=]*=\\s*)\\[[\\s\\S]*?\\];`);
  if (!arrayRegex.test(currentTs)) {
    throw new Error(`Could not find export const ${exportName} in ${MENU_FILE}.`);
  }

  const updatedTs = currentTs.replace(arrayRegex, `$1${JSON.stringify(combined, null, 2)};`);
  fs.writeFileSync(MENU_FILE, updatedTs);

  console.log(`Saved full menu (${countDishes(newMenus[0])} items) for ${nextBatch[0]}.`);
}

run();
