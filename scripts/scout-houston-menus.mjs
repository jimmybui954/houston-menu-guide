import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execSync } from "node:child_process";

const API_KEY = process.env.GEMINI_API_KEY;
const MENU_FILE = "src/data/houstonMenus.ts";
const QUEUE_FILE = "scripts/restaurant-queue.json";
const PROGRESS_FILE = "scripts/texas-progress.json";
const BATCH_SIZE = 2;
const REFRESH_DAYS = 30;
const MIN_COMPLETE_ITEMS = 8;

const TEXAS_AREAS = [
  "Chinatown / Bellaire Blvd, Houston, TX 77036",
  "Montrose, Houston, TX 77006",
  "The Heights, Houston, TX 77008",
  "Midtown, Houston, TX 77002",
  "Galleria / Uptown, Houston, TX 77056",
  "East Downtown / EaDo, Houston, TX 77003",
  "Museum District / Rice Village, Houston, TX 77005",
  "Spring Branch / Long Point, Houston, TX 77055",
  "Sharpstown / Southwest Houston, TX 77074",
  "Memorial / Energy Corridor, Houston, TX 77079",
  "Katy, TX 77494",
  "Sugar Land, TX 77479",
  "Pearland, TX 77584",
  "The Woodlands / Spring, TX 77380",
  "Cypress, TX 77429",
  "Clear Lake / Webster, TX 77598",
  "Pasadena, TX 77502",
  "Conroe, TX 77301",
  "Baytown, TX 77520",
  "Galveston, TX 77550",
  "Beaumont / Port Arthur, TX 77701",
  "Downtown / South Congress, Austin, TX 78704",
  "East Austin, Austin, TX 78702",
  "North Austin / Domain, Austin, TX 78758",
  "Round Rock / Cedar Park, TX 78664",
  "San Marcos / New Braunfels, TX 78666",
  "College Station / Bryan, TX 77840",
  "Waco, TX 76701",
  "Killeen / Temple, TX 76541",
  "River Walk / Pearl District, San Antonio, TX 78205",
  "Northwest / Medical Center, San Antonio, TX 78229",
  "North Central / Stone Oak, San Antonio, TX 78258",
  "Corpus Christi, TX 78401",
  "Laredo, TX 78040",
  "McAllen / Edinburg, TX 78501",
  "Brownsville / Harlingen, TX 78520",
  "Deep Ellum / Uptown, Dallas, TX 75201",
  "Bishop Arts / Oak Cliff, Dallas, TX 75208",
  "Carrollton / Koreatown, Dallas, TX 75006",
  "Plano / Frisco, TX 75074",
  "Richardson / Garland, TX 75080",
  "Irving / Las Colinas, TX 75039",
  "Arlington / Grand Prairie, TX 76011",
  "Downtown / Stockyards, Fort Worth, TX 76102",
  "Denton, TX 76201",
  "Tyler / Longview, TX 75701",
  "El Paso, TX 79901",
  "Midland / Odessa, TX 79701",
  "Lubbock, TX 79401",
  "Amarillo, TX 79101"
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
    const endpoint = "https://" + host + "/v1beta/models/" + model + ":generateContent?key=" + API_KEY;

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

        if (!res.ok && useSearch && res.status !== 503) {
          lastError = data;
          continue;
        }

        const rawText = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
        const tick = String.fromCharCode(96);
        const fence = tick + tick + tick;
        let cleanedJson = rawText.trim();
        if (cleanedJson.startsWith(fence)) {
          cleanedJson = cleanedJson.slice(3).replace(/^json/i, "").trim();
        }
        if (cleanedJson.endsWith(fence)) {
          cleanedJson = cleanedJson.slice(0, -3).trim();
        }

        if (res.ok && cleanedJson) {
          console.log("Succeeded with " + model + " (attempt " + attempt + ", search=" + useSearch + ").");
          return cleanedJson;
        }

        lastError = data;
        if (res.status === 503 || res.status === 429) {
          console.log(model + " busy (" + res.status + "), waiting " + (attempt * 5) + "s...");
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
  const dumpScript = [
    "import * as mod from " + JSON.stringify(menuFileUrl) + ";",
    "const entry = Object.entries(mod).find(([, v]) => Array.isArray(v) && v.length > 0 && v[0] && typeof v[0] === 'object' && 'address' in v[0]);",
    "if (!entry) throw new Error('Could not locate restaurant array in " + MENU_FILE + ".');",
    "console.log(JSON.stringify({ exportName: entry[0], items: entry[1] }));"
  ].join("\n");

  const tmpFile = path.resolve("scripts/.tmp-read.mts");
  fs.writeFileSync(tmpFile, dumpScript);
  let exportName = "";
  let parsedExisting = [];
  try {
    const stdout = execSync("npx --yes tsx " + JSON.stringify(tmpFile), { encoding: "utf8" });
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

  const getKey = (name, city = "") =>
    String(name).trim().toLowerCase() + "|" + String(city).trim().toLowerCase();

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
  const freshKeys = combined
    .filter(isFreshAndComplete)
    .map(m => getKey(getName(m), m.city || ""));

  let queue = fs.existsSync(QUEUE_FILE) ? JSON.parse(fs.readFileSync(QUEUE_FILE, "utf8")) : [];
  let nextBatch = queue
    .filter(entry => {
      const parts = entry.split(",");
      const rName = (parts[0] || "").trim().toLowerCase();
      const rCity = (parts[parts.length - 2] || "").trim().toLowerCase();
      return !freshKeys.some(k => {
        const [sName, sCity] = k.split("|");
        const sameName = sName && rName && (sName.includes(rName) || rName.includes(sName));
        const sameCity = !rCity || !sCity || sCity === rCity;
        return sameName && sameCity;
      });
    })
    .slice(0, BATCH_SIZE);

  if (nextBatch.length === 0) {
    let progress = { areaIndex: 0 };
    if (fs.existsSync(PROGRESS_FILE)) {
      try { progress = JSON.parse(fs.readFileSync(PROGRESS_FILE, "utf8")); } catch {}
    }
    const idx = (progress.areaIndex || 0) % TEXAS_AREAS.length;
    const area = TEXAS_AREAS[idx];

    console.log("Queue complete—discovering 15 new Texas restaurants in " + area + " (" + (idx + 1) + "/" + TEXAS_AREAS.length + ")...");
    const discoverPrompt = [
      "List 15 real, currently operating restaurants in or near " + area + " that have publicly accessible online menus.",
      "Exclude all of these already-listed restaurants:",
      combined.slice(-60).map(m => getName(m) + " (" + (m.city || "TX") + ")").join(", ") || "None",
      "Return ONLY a valid JSON array of strings formatted exactly like:",
      '["Restaurant Name, Full Street Address, City, TX ZIP"]'
    ].join("\n");

    const discoveredRaw = await callGeminiWithRetry(discoverPrompt, true);
    const discoveredList = JSON.parse(discoveredRaw);
    if (Array.isArray(discoveredList) && discoveredList.length > 0) {
      queue = [...new Set([...queue, ...discoveredList])];
      fs.writeFileSync(QUEUE_FILE, JSON.stringify(queue, null, 2));
      fs.writeFileSync(PROGRESS_FILE, JSON.stringify({ areaIndex: (idx + 1) % TEXAS_AREAS.length, lastArea: area }, null, 2));
      nextBatch = discoveredList.slice(0, BATCH_SIZE);
    }
  }

  if (nextBatch.length === 0) {
    console.log("No new Texas restaurants found this cycle.");
    return;
  }

  const sampleShape = parsedExisting[0] || {};
  const today = new Date().toISOString().slice(0, 10);
  let totalAddedItems = 0;

  for (const targetRestaurant of nextBatch) {
    console.log("--- Scouting full Texas menu for: " + targetRestaurant + " ---");

    const scoutPrompt = [
      "Use Google Search to find the ENTIRE, UNABRIDGED menu for this Texas restaurant from its official website or direct ordering page (Toast, Square, Clover, etc.):",
      targetRestaurant,
      "Return ONLY a valid raw JSON object matching this exact structure (in English first):",
      JSON.stringify({ ...sampleShape, isPlaceholder: false, lastVerified: today }, null, 2),
      "Rules:",
      "- Extract EVERY SINGLE category (Appetizers, Soups, Salads, Noodles, Rice, Entrees, Chef Specials, Sides, Beverages, Desserts, etc.) and EVERY SINGLE dish on the menu. Do NOT stop early—include the complete menu (typically 20-60+ dishes).",
      '- Set the exact "city", "state": "TX", "neighborhood", "zip", "address", "phone", "openingHours", and "sourceUrl" for this Texas location.',
      "- Include exact prices as numbers (or null if unlisted).",
      '- Include "imageUrl" ONLY if a verified dish photo URL exists on the restaurant\'s official site/ordering page (otherwise null) and descriptive "imageAlt" text.'
    ].join("\n");

Use code with caution.
const englishRaw = await callGeminiWithRetry(scoutPrompt, true);
const englishMenu = JSON.parse(englishRaw);
const extractedCount = countDishes(englishMenu);
console.log("Pass 1 extracted " + extractedCount + " dishes for " + targetRestaurant + ".");
const translatePrompt = [
'Translate every category name, dish name, dish description, and "imageAlt" in this JSON object so each text field is an object with all 5 language keys: "en", "es", "zh-CN", "vi", and "tl".',
"Keep ALL " + extractedCount + " dishes, IDs, prices, hours, URLs, and structure 100% intact—do NOT remove any items:",
JSON.stringify(englishMenu)
].join("\n");
const translatedRaw = await callGeminiWithRetry(translatePrompt, false);
const finalMenu = JSON.parse(translatedRaw);
const menuObj = Array.isArray(finalMenu) ? finalMenu[0] : finalMenu;
const newKey = getKey(getName(menuObj), menuObj.city || "");
combined = combined.filter(m => getKey(getName(m), m.city || "") !== newKey);
combined.push(menuObj);
totalAddedItems += countDishes(menuObj);
await sleep(3000);
}
const currentTs = fs.readFileSync(MENU_FILE, "utf8");
const exportMarker = "export const " + exportName;
const exportIdx = currentTs.indexOf(exportMarker);
if (exportIdx === -1) {
throw new Error("Could not find " + exportMarker + " in " + MENU_FILE + ".");
}
const eqIdx = currentTs.indexOf("=", exportIdx);
const openBracketIdx = currentTs.indexOf("[", eqIdx);
const backslash = String.fromCharCode(92);
const backtick = String.fromCharCode(96);
let depth = 0;
let inStr = null;
let closeBracketIdx = -1;
for (let i = openBracketIdx; i < currentTs.length; i++) {
const ch = currentTs[i];
if (inStr) {
if (ch === backslash) { i++; continue; }
if (ch === inStr) inStr = null;
continue;
}
if (ch === '"' || ch === "'" || ch === backtick) {
inStr = ch;
} else if (ch === "[") {
depth++;
} else if (ch === "]") {
depth--;
if (depth === 0) {
closeBracketIdx = i;
break;
}
}
}
if (closeBracketIdx === -1) {
throw new Error("Could not find closing bracket for " + exportName + " in " + MENU_FILE + ".");
}
const updatedTs =
currentTs.slice(0, openBracketIdx) +
JSON.stringify(combined, null, 2) +
currentTs.slice(closeBracketIdx + 1);
fs.writeFileSync(MENU_FILE, updatedTs);
console.log("Done! Saved " + nextBatch.length + " full Texas restaurants (" + totalAddedItems + " total dishes). Directory total: " + combined.length + " restaurants.");
}
run();

### Quick Steps
1. Click the **Copy** button at the bottom-right of the code block above.
2. Open **`scripts/scout-houston-menus.mjs`** on GitHub -> click the **pencil icon** -> `Ctrl + A` -> `Ctrl + V` -> **Commit changes...** -> **Commit directly to the `main` branch**.
3. Go to **Actions** -> **Auto Scout Houston Menus** -> **Run workflow** -> **Run workflow**.

<FollowUp>
Did the workflow finish with a **green checkmark** and display your new multi-dish menus on your live Cloudflare website?
</FollowUp>
