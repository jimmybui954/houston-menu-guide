import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execSync } from "node:child_process";

const API_KEY = process.env.GEMINI_API_KEY;
const MENU_FILE = "src/data/houstonMenus.ts";
const QUEUE_FILE = "scripts/restaurant-queue.json";
const BATCH_SIZE = 3;          // Scouts 3 full restaurants per workflow run (~45–90 seconds total)
const REFRESH_DAYS = 30;       // Re-verify menus every 30 days
const MIN_COMPLETE_ITEMS = 15; // Re-scouts any partial menu with fewer than 15 items

const HOUSTON_AREAS = [
  "Chinatown / Bellaire Blvd (77036)",
  "Montrose (77006)",
  "The Heights (77008)",
  "Midtown (77002)",
  "Galleria / Uptown (77056)",
  "East Downtown / EaDo (77003)",
  "Museum District / Rice Village (77005)",
  "Spring Branch / Long Point (77055)",
  "Sharpstown / Southwest Houston (77074)",
  "Memorial / Energy Corridor (77079)"
];

const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-3.8-flash"
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function callGeminiWithRetry(prompt, enableSearch = true) {
  const host = ["generativelanguage", "googleapis", "com"].join(".");
  let lastError = null;

  for (const model of MODELS) {
    const endpoint = `https://${host}/v1beta/models/${model}:generateContent?key=${API_KEY}`;

    for (let attempt = 1; attempt <= 3; attempt++) {
      for (const useSearch of enableSearch ? [true, false] : [false]) {
        const body = {
          contents: [{ parts: [{ text: prompt }] }],
          ...(useSearch ? { tools: [{ googleSearch: {} }] } : {}),
          generationConfig: {
            responseMimeType: "application/json",
            maxOutputTokens: 65536
          }
        };

        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });

        const data = await res.json();

        if (!res.ok && useSearch && res.status !== 503 && res.status !== 429) {
          lastError = data;
          continue;
        }

        const rawText = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
        const cleanedJson = rawText.replace(/```json|```/gi, "").trim();

        if (res.ok && cleanedJson) {
          console.log(`Succeeded with ${model} (attempt ${attempt}, search=${useSearch}).`);
          return cleanedJson;
        }

        lastError = data;
        if (res.status === 503 || res.status === 429) {
          console.log(`${model} busy (${res.status}), waiting ${attempt * 5}s...`);
          await sleep(attempt * 5000);
          break;
        }
      }
    }
  }

  throw new Error("All Gemini models temporarily unavailable: " + JSON.stringify(lastError));
}

async function run() {
  if (!API_KEY) throw new Error("GEMINI_API_KEY secret is missing.");

  const menuFileUrl = pathToFileURL(path.resolve(MENU_FILE)).href;
  const dumpScript = `
    import * as mod from ${JSON.stringify(menuFileUrl)};
    const entry = Object.entries(mod).find(
      ([, v]) => Array.isArray(v) && v.length > 0 && v[0] && typeof v[0] === "object" && "address" in v[0]
    );
    if (!entry) throw new Error("Could not locate restaurant array in ${MENU_FILE}.");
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

  let combined = parsedExisting.filter(m => m && !m.isPlaceholder);
  const freshNames = combined.filter(isFreshAndComplete).map(m => getName(m).toLowerCase()).filter(Boolean);

  let queue = fs.existsSync(QUEUE_FILE) ? JSON.parse(fs.readFileSync(QUEUE_FILE, "utf8")) : [];
  let nextBatch = queue
    .filter(entry => {
      const restaurantName = entry.split(",")[0].trim().toLowerCase();
      return !freshNames.some(saved => saved.includes(restaurantName) || restaurantName.includes(saved));
    })
    .slice(0, BATCH_SIZE);

  // Auto-discover 15 more Houston restaurants whenever the queue runs out
  if (nextBatch.length === 0) {
    const area = HOUSTON_AREAS[combined.length % HOUSTON_AREAS.length];
    console.log(`Queue empty—discovering 15 new Houston restaurants in ${area}...`);
    const discoverPrompt = `
List 15 real, currently operating restaurants in ${area}, Houston, TX that have publicly accessible online menus.
Exclude all of these already-listed restaurants:
${combined.map(m => getName(m)).join(", ") || "None"}

Return ONLY a valid JSON array of strings formatted exactly like:
["Restaurant Name, Full Street Address, Houston, TX ZIP"]
`;
    const discoveredRaw = await callGeminiWithRetry(discoverPrompt, true);
    const discoveredList = JSON.parse(discoveredRaw);
    if (Array.isArray(discoveredList) && discoveredList.length > 0) {
      queue = [...new Set([...queue, ...discoveredList])];
      fs.writeFileSync(QUEUE_FILE, JSON.stringify(queue, null, 2));
      nextBatch = discoveredList.slice(0, BATCH_SIZE);
    }
  }

  if (nextBatch.length === 0) {
    console.log("No new restaurants found this cycle.");
    return;
  }

  const sampleShape = parsedExisting[0] || {};
  const today = new Date().toISOString().slice(0, 10);
  let totalAddedItems = 0;

  // Process each of the 3 restaurants individually so none get truncated
  for (const targetRestaurant of nextBatch) {
    console.log(`--- Scouting full menu for: ${targetRestaurant} ---`);

    const scoutPrompt = `
Use Google Search to find the ENTIRE, UNABRIDGED menu for this Houston, TX restaurant from its official website or direct ordering page (Toast, Square, Clover, etc.):
${targetRestaurant}

Return ONLY a valid raw JSON object matching this exact structure (in English first):
${JSON.stringify({ ...sampleShape, isPlaceholder: false, lastVerified: today }, null, 2)}

Rules:
- Extract EVERY SINGLE category (Appetizers, Soups, Salads, Noodles, Rice, Entrees, Chef Specials, Sides, Beverages, Desserts, etc.) and EVERY SINGLE dish on the menu. Do NOT stop early or return just 1 item—include the complete menu (typically 20–60+ dishes).
- Include exact prices as numbers (or null if unlisted), verified openingHours, address, phone, and sourceUrl.
- Include "imageUrl" ONLY if a verified dish photo URL exists on the restaurant's official site/ordering page (otherwise null) and descriptive "imageAlt" text.
`;

    const englishRaw = await callGeminiWithRetry(scoutPrompt, true);
    const englishMenu = JSON.parse(englishRaw);
    const extractedCount = countDishes(englishMenu);
    console.log(`Pass 1 extracted ${extractedCount} dishes for ${targetRestaurant}.`);

    const translatePrompt = `
Translate every category name, dish name, dish description, and "imageAlt" in this JSON object so each text field is an object with all 5 language keys: "en", "es", "zh-CN", "vi", and "tl".
Keep ALL ${extractedCount} dishes, IDs, prices, hours, URLs, and structure 100% intact—do NOT remove any items:

${JSON.stringify(englishMenu)}
`;

    const translatedRaw = await callGeminiWithRetry(translatePrompt, false);
    const finalMenu = JSON.parse(translatedRaw);
    const menuObj = Array.isArray(finalMenu) ? finalMenu[0] : finalMenu;

    const newName = getName(menuObj).toLowerCase();
    combined = combined.filter(m => {
      const saved = getName(m).toLowerCase();
      return !(saved && newName && (saved.includes(newName) || newName.includes(saved)));
    });
    combined.push(menuObj);
    totalAddedItems += countDishes(menuObj);

    // Pause 3 seconds between restaurants to avoid Gemini burst rate limits
    await sleep(3000);
  }

  const currentTs = fs.readFileSync(MENU_FILE, "utf8");
  const arrayRegex = new RegExp(`(export const ${exportName}[^=]*=\\s*)\\[[\\s\\S]*?\\];`);
  if (!arrayRegex.test(currentTs)) {
    throw new Error(`Could not find export const ${exportName} in ${MENU_FILE}.`);
  }

  const updatedTs = currentTs.replace(arrayRegex, `$1${JSON.stringify(combined, null, 2)};`);
  fs.writeFileSync(MENU_FILE, updatedTs);

  console.log(`Done! Saved ${nextBatch.length} full restaurants (${totalAddedItems} total dishes). Directory total: ${combined.length} restaurants.`);
}

run();
