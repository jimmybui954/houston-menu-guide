import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const MENUS_FILE = path.join(ROOT_DIR, "src", "data", "houstonMenus.ts");
const QUEUE_FILE = path.join(ROOT_DIR, "scripts", "restaurant-queue.json");
const PROGRESS_FILE = path.join(ROOT_DIR, "scripts", "texas-progress.json");

const BATCH_SIZE = 15;
const AUDIT_SLOTS = 8;
const API_KEY = process.env.GEMINI_API_KEY;
const MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash"];
const TX_CITIES = [
  "Houston", "Austin", "Dallas", "San Antonio", "Fort Worth", "El Paso",
  "Plano", "Arlington", "Corpus Christi", "Katy", "Sugar Land",
  "The Woodlands", "Frisco", "Round Rock", "McKinney", "Pearland",
  "Spring", "Cypress", "Galveston", "Fredericksburg", "Waco", "Lubbock"
];

if (!API_KEY) {
  console.error("FATAL: Missing GEMINI_API_KEY secret.");
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slugify = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function getText(val) {
  if (!val) return "";
  if (typeof val === "string") return val.trim();
  if (typeof val === "object") return String(val.en || Object.values(val)[0] || "").trim();
  return String(val).trim();
}

function toLocalized(newStr, oldVal) {
  const clean = getText(newStr);
  if (oldVal && typeof oldVal === "object" && !Array.isArray(oldVal)) {
    return { ...oldVal, en: clean || oldVal.en || "" };
  }
  return { en: clean, es: clean, zh: clean, vi: clean, tl: clean };
}

const keyOf = (r) => getText(r?.name).toLowerCase() + "|" + getText(r?.city).toLowerCase();

function readJson(p, fb) {
  try {
    return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : fb;
  } catch {
    return fb;
  }
}

function writeJson(p, d) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(d, null, 2) + "\n", "utf8");
}

function loadExistingMenus() {
  if (!fs.existsSync(MENUS_FILE)) {
    return { prefix: "export const houstonMenus = ", suffix: ";\n", menus: [] };
  }
  const src = fs.readFileSync(MENUS_FILE, "utf8");
  const m = /export\s+const\s+houstonMenus\b[^=]*=\s*/.exec(src);
  if (!m) throw new Error("Could not find 'export const houstonMenus =' in src/data/houstonMenus.ts");

  const start = src.indexOf("[", m.index + m[0].length);
  let depth = 0, inStr = false, q = "", esc = false, end = -1;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === q) inStr = false;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { inStr = true; q = c; }
    else if (c === "[") depth++;
    else if (c === "]" && --depth === 0) { end = i + 1; break; }
  }

  const sandbox = new Proxy(
    {
      hours: (...a) => (a.length === 1 ? a[0] : a.join(" | ")),
      L: (en, es, zh, vi, tl) => ({ en, es: es || en, zh: zh || en, vi: vi || en, tl: tl || en }),
      item: (o) => o,
    },
    { has: () => true, get: (t, p) => (p in t ? t[p] : typeof p === "symbol" ? undefined : String(p)) }
  );
  const menus = vm.runInNewContext("(" + src.slice(start, end) + ")", sandbox);
  return {
    prefix: src.slice(0, start),
    suffix: src.slice(end),
    menus: Array.isArray(menus) ? menus : [],
  };
}

function extractAllDishes(restaurant) {
  if (!restaurant || typeof restaurant !== "object") return [];
  if (Array.isArray(restaurant.items)) return restaurant.items;
  if (Array.isArray(restaurant.menu)) return restaurant.menu;
  if (Array.isArray(restaurant.dishes)) return restaurant.dishes;
  if (Array.isArray(restaurant.menuItems)) return restaurant.menuItems;
  if (Array.isArray(restaurant.categories)) {
    const flat = [];
    for (const cat of restaurant.categories) {
      const catName = getText(cat?.name || cat?.category) || "Main Menu";
      const list = cat?.items || cat?.dishes || [];
      for (const d of list) {
        flat.push({ ...d, category: d?.category || catName });
      }
    }
    return flat;
  }
  return [];
}

async function callGemini(prompt) {
  const host = ["https://generativelanguage", "googleapis", "com"].join(".");
  for (const model of MODELS) {
    const url = host + "/v1beta/models/" + model + ":generateContent?key=" + API_KEY;
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.15,
              responseMimeType: "application/json",
            },
          }),
        });
        if (res.status === 429 || res.status === 503) {
          console.warn("  [" + model + "] Rate/load limit (" + res.status + "), retrying...");
          await sleep(attempt * 6000);
          continue;
        }
        if (!res.ok) {
          const errBody = await res.text();
          throw new Error("HTTP " + res.status + ": " + errBody.slice(0, 160));
        }
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed[0] || {} : parsed;
      } catch (e) {
        console.warn("  [" + model + "] Attempt " + attempt + " error: " + e.message);
        if (attempt < 4) await sleep(attempt * 4000);
      }
    }
  }
  throw new Error("All Gemini models failed.");
}

async function ensureQueueHasRestaurants(unseen, existingKeys, progress) {
  let attempts = 0;
  while (unseen.length < 25 && attempts < 2) {
    attempts++;
    const idx = (progress.areaIndex || 0) % TX_CITIES.length;
    const city = TX_CITIES[idx];
    progress.areaIndex = idx + 1;
    console.log("Queue has " + unseen.length + " items. Scouting 40 real restaurants in " + city + ", TX...");
    try {
      const res = await callGemini(
        'List 40 real, operating restaurants in "' + city + ', Texas" that have publicly available menus online. Include local favorites, neighborhood spots, and popular regional chains. Return ONLY a JSON object: { "restaurants": [{ "name": "Exact Name", "city": "' + city + '", "address": "Full street address", "cuisine": "Cuisine type" }] }'
      );
      const list = Array.isArray(res?.restaurants) ? res.restaurants : Array.isArray(res) ? res : [];
      const freshOnes = list.filter((r) => getText(r?.name) && !existingKeys.has(keyOf(r)));
      console.log("  Added " + freshOnes.length + " unseen restaurants from " + city + " to queue.");
      unseen = [...unseen, ...freshOnes];
    } catch (e) {
      console.warn("  Queue refill failed for " + city + ": " + e.message);
    }
    await sleep(3000);
  }
  return unseen;
}

function buildMenuPrompt(r, existingDishes) {
  const rName = getText(r.name);
  const rCity = getText(r.city) || "Texas";
  const rAddr = getText(r.address);
  const savedList = existingDishes
    .map((i) => getText(i.name) + (i.price != null ? " ($" + i.price + ")" : ""))
    .filter(Boolean)
    .join(", ");

  return [
    'You are auditing and building an EXACT, 100% unabridged replica of the publicly available menu for "' + rName + '" located in "' + rCity + '" (' + rAddr + ").",
    savedList
      ? "ALREADY SAVED ON OUR WEBSITE (" + existingDishes.length + " items): " + savedList + "\nYOUR TASK: Keep every valid item above, verify/update their prices, and find EVERY SINGLE MISSING DISH, SIDE, SAUCE, COMBO, AND DRINK from their public menu."
      : "YOUR TASK: Extract EVERY SINGLE DISH, SIDE, COMBO, AND DRINK from their public menu.",
    "Check ALL sections systematically: Appetizers/Starters, Soups/Salads, Main Entrees/Specialties, Tacos/Burgers/Sandwiches/Pizza/Pasta, Sides/Add-ons, Kids/Lunch Specials, Desserts, and ALL Beverages (sodas, teas, coffees, juices, smoothies, mocktails).",
    "Strict Rules:",
    "- Never summarize or limit to popular items; include the entire public menu.",
    "- Use exact numeric prices (e.g., 13.50) when publicly listed, or null if unknown.",
    '- Return ONLY a JSON object with exact keys: { "name": "' + rName + '", "city": "' + rCity + '", "state": "TX", "address": "Street address", "cuisine": "Cuisine", "hours": "Hours", "items": [{ "name": "Exact Dish Name", "category": "Section Name", "price": 12.99, "description": "Menu description", "dietary": [] }] }',
  ].join("\n");
}

function mergeRestaurant(existing, fresh, siteUsesLocalized) {
  const oldDishes = extractAllDishes(existing);
  const newDishes = extractAllDishes(fresh);
  const usesLocalized =
    siteUsesLocalized ||
    (existing.name && typeof existing.name === "object") ||
    (oldDishes[0] && typeof oldDishes[0].name === "object");

  const map = new Map();
  for (const old of oldDishes) {
    const k = getText(old?.name).toLowerCase();
    if (k) map.set(k, old);
  }

  let added = 0;
  for (const item of newDishes) {
    const rawName = getText(item?.name);
    const k = rawName.toLowerCase();
    if (!k) continue;
    const prev = map.get(k);
    if (!prev) added++;

    const rawCat = getText(item.category) || getText(prev?.category) || "Main Menu";
    const rawDesc = getText(item.description) || getText(prev?.description) || "";

    map.set(k, {
      ...prev,
      ...item,
      name: usesLocalized ? toLocalized(rawName, prev?.name) : rawName,
      category: usesLocalized ? toLocalized(rawCat, prev?.category) : rawCat,
      description: usesLocalized ? toLocalized(rawDesc, prev?.description) : rawDesc,
      price: item.price ?? prev?.price ?? null,
      dietary: Array.isArray(item.dietary) ? item.dietary : prev?.dietary || [],
    });
  }

  const mergedItems = Array.from(map.values());
const finalName = getText(existing.name) || getText(fresh.name);
const finalCity = getText(existing.city) || getText(fresh.city) || "Houston";
const updated = {
...existing,
...fresh,
id: existing.id || slugify(finalName + "-" + finalCity),
name: usesLocalized ? toLocalized(finalName, existing.name) : finalName,
city: finalCity,
state: getText(existing.state) || getText(fresh.state) || "TX",
address: getText(existing.address) || getText(fresh.address) || "",
cuisine: usesLocalized
? toLocalized(getText(existing.cuisine) || getText(fresh.cuisine), existing.cuisine)
: getText(existing.cuisine) || getText(fresh.cuisine),
items: mergedItems,
lastVerified: new Date().toISOString(),
};
if (Array.isArray(existing.menu)) updated.menu = mergedItems;
if (Array.isArray(existing.categories)) {
const grouped = new Map();
for (const dish of mergedItems) {
const cat = getText(dish.category) || "Main Menu";
if (!grouped.has(cat)) grouped.set(cat, []);
grouped.get(cat).push(dish);
}
updated.categories = Array.from(grouped.entries()).map(([name, items]) => ({ name, items }));
}
return { merged: updated, added, returnedCount: newDishes.length };
}
async function main() {
const { prefix, suffix, menus } = loadExistingMenus();
const siteUsesLocalized = menus.some((m) => m?.name && typeof m.name === "object");
const progress = readJson(PROGRESS_FILE, { totalRuns: 0, totalItemsAdded: 0, areaIndex: 0 });
const existingKeys = new Set(menus.map(keyOf));
let unseen = readJson(QUEUE_FILE, []).filter((q) => getText(q?.name) && !existingKeys.has(keyOf(q)));
console.log("Loaded " + menus.length + " existing restaurants and " + unseen.length + " queued restaurants.");
unseen = await ensureQueueHasRestaurants(unseen, existingKeys, progress);
const sortedExisting = [...menus].sort((a, b) => {
if (!a.lastVerified && !b.lastVerified) return 0;
if (!a.lastVerified) return -1;
if (!b.lastVerified) return 1;
return new Date(a.lastVerified) - new Date(b.lastVerified);
});
const auditBatch = sortedExisting.slice(0, Math.min(AUDIT_SLOTS, sortedExisting.length));
const newBatch = unseen.slice(0, Math.max(0, BATCH_SIZE - auditBatch.length));
const batch = [
...auditBatch.map((d) => ({ d, mode: "AUDIT" })),
...newBatch.map((d) => ({ d, mode: "NEW" })),
];
console.log("Processing batch: " + auditBatch.length + " menu audits + " + newBatch.length + " new restaurants.");
const idxMap = new Map(menus.map((m, i) => [m.id || keyOf(m), i]));
const doneKeys = new Set();
let totalAdded = 0;
let newRestaurantsAdded = 0;
for (const { d, mode } of batch) {
const existingDishes = extractAllDishes(d);
const label = getText(d.name);
console.log("[" + mode + "] " + label + " (" + (getText(d.city) || "TX") + ") — currently " + existingDishes.length + " items...");
try {
const fresh = await callGemini(buildMenuPrompt(d, existingDishes));
const { merged, added, returnedCount } = mergeRestaurant(d, fresh, siteUsesLocalized);
if (merged.items.length === 0) {
console.warn("  WARNING: Gemini returned 0 dishes for " + label + " (raw returned: " + returnedCount + "). Skipping save.");
} else {
const lk = d.id || keyOf(d);
if (idxMap.has(lk)) {
menus[idxMap.get(lk)] = merged;
} else {
menus.push(merged);
idxMap.set(merged.id, menus.length - 1);
newRestaurantsAdded++;
}
if (mode === "NEW") doneKeys.add(keyOf(d));
totalAdded += added;
console.log("  SAVED " + getText(merged.name) + ": " + merged.items.length + " total items (+" + added + " new items).");
}
} catch (e) {
console.error("  ERROR on " + label + ":", e.message);
}
await sleep(4500);
}
fs.writeFileSync(MENUS_FILE, prefix + JSON.stringify(menus, null, 2) + suffix, "utf8");
writeJson(QUEUE_FILE, unseen.filter((q) => !doneKeys.has(keyOf(q))));
writeJson(PROGRESS_FILE, {
...progress,
totalRuns: (progress.totalRuns || 0) + 1,
totalItemsAdded: (progress.totalItemsAdded || 0) + totalAdded,
lastRun: new Date().toISOString(),
});
console.log(
"SUMMARY: Total restaurants = " + menus.length +
" (+" + newRestaurantsAdded + " new) | Menu items added this run = " + totalAdded
);
}
main().catch((e) => {
console.error("Fatal:", e);
process.exit(1);
});
