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
const isLocObj = (v) => v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "es" in v);

function getText(val) {
  if (!val) return "";
  if (typeof val === "string") return val.trim();
  if (typeof val === "object") return String(val.en || Object.values(val)[0] || "").trim();
  return String(val).trim();
}

function formatField(val, shouldBeLocalized, fallbackObj) {
  const clean = getText(val);
  if (!shouldBeLocalized) return clean;
  if (isLocObj(val)) return { ...val, en: clean || val.en || "" };
  if (isLocObj(fallbackObj)) return { ...fallbackObj, en: clean || fallbackObj.en || "" };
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

// Detect exact field types from the first valid restaurant in houstonMenus.ts
function detectSchemaShape(menus) {
  const sample = menus[0] || {};
  const sampleDishes = extractAllDishes(sample);
  const sampleDish = sampleDishes[0] || {};
  return {
    restNameLoc: isLocObj(sample.name),
    restCuisineLoc: isLocObj(sample.cuisine),
    restAddressLoc: isLocObj(sample.address),
    dishNameLoc: isLocObj(sampleDish.name),
    dishCatLoc: isLocObj(sampleDish.category),
    dishDescLoc: isLocObj(sampleDish.description),
    template: sample,
  };
}

// Normalize any restaurant object to strictly match the detected schema so React never crashes
function normalizeRestaurantSchema(rest, shape) {
  const dishes = extractAllDishes(rest).map((d) => ({
    ...d,
    id: d.id || slugify(getText(d.name)),
    name: formatField(d.name, shape.dishNameLoc, d.name),
    category: formatField(d.category || "Main Menu", shape.dishCatLoc, d.category),
    description: formatField(d.description || "", shape.dishDescLoc, d.description),
    price: typeof d.price === "number" ? d.price : Number(d.price) || 0,
    image: d.image || "/placeholder.svg",
    dietary: Array.isArray(d.dietary) ? d.dietary : [],
  }));

  const normalized = {
    ...shape.template,
    ...rest,
    id: rest.id || slugify(getText(rest.name) + "-" + (getText(rest.city) || "tx")),
    name: formatField(rest.name, shape.restNameLoc, rest.name),
    city: getText(rest.city) || "Houston",
    state: getText(rest.state) || "TX",
    address: formatField(rest.address || "", shape.restAddressLoc, rest.address),
    cuisine: formatField(rest.cuisine || "Restaurant", shape.restCuisineLoc, rest.cuisine),
    hours: rest.hours && typeof rest.hours === "object" ? rest.hours : shape.template.hours || rest.hours || "",
    image: rest.image || shape.template.image || "/placeholder.svg",
    items: dishes,
  };

  if (Array.isArray(rest.menu) || Array.isArray(shape.template.menu)) normalized.menu = dishes;
  if (Array.isArray(rest.categories) || Array.isArray(shape.template.categories)) {
    const grouped = new Map();
    for (const dish of dishes) {
      const cat = getText(dish.category) || "Main Menu";
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat).push(dish);
    }
    normalized.categories = Array.from(grouped.entries()).map(([name, items]) => ({ name, items }));
  }
  return normalized;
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
          await sleep(attempt * 6000);
          continue;
        }
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed[0] || {} : parsed;
      } catch (e) {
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
    try {
      const res = await callGemini(
        'List 40 real, operating restaurants in "' + city + ', Texas" with publicly available menus. Return ONLY JSON: { "restaurants": [{ "name": "Exact Name", "city": "' + city + '", "address": "Full street address", "cuisine": "Cuisine type" }] }'
      );
      const list = Array.isArray(res?.restaurants) ? res.restaurants : Array.isArray(res) ? res : [];
      const freshOnes = list.filter((r) => getText(r?.name) && !existingKeys.has(keyOf(r)));
      unseen = [...unseen, ...freshOnes];
    } catch {}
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
    'Audit and build an EXACT, 100% unabridged replica of the publicly available menu for "' + rName + '" in "' + rCity + '" (' + rAddr + ").",
    savedList
      ? "ALREADY SAVED (" + existingDishes.length + " items): " + savedList + "\nKeep valid items, verify prices, and find EVERY SINGLE MISSING DISH, SIDE, SAUCE, COMBO, AND DRINK."
      : "Extract EVERY SINGLE DISH, SIDE, COMBO, AND DRINK from their public menu.",
    "Check ALL sections: Appetizers/Starters, Soups/Salads, Main Entrees/Specialties, Tacos/Burgers/Sandwiches/Pizza/Pasta, Sides/Add-ons, Kids/Lunch Specials, Desserts, and ALL Beverages.",
'Return ONLY JSON: { "name": "' + rName + '", "city": "' + rCity + '", "state": "TX", "address": "Street address", "cuisine": "Cuisine", "items": [{ "name": "Exact Dish Name", "category": "Section Name", "price": 12.99, "description": "Menu description", "dietary": [] }] }',
].join("\n");
}
function mergeRestaurant(existing, fresh, shape) {
const oldDishes = extractAllDishes(existing);
const newDishes = extractAllDishes(fresh);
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
map.set(k, {
...prev,
...item,
id: prev?.id || slugify(rawName),
name: formatField(rawName, shape.dishNameLoc, prev?.name),
category: formatField(getText(item.category) || getText(prev?.category) || "Main Menu", shape.dishCatLoc, prev?.category),
description: formatField(getText(item.description) || getText(prev?.description) || "", shape.dishDescLoc, prev?.description),
price: typeof item.price === "number" ? item.price : prev?.price ?? 0,
image: prev?.image || item.image || "/placeholder.svg",
dietary: Array.isArray(item.dietary) ? item.dietary : prev?.dietary || [],
});
}
const combined = {
...existing,
...fresh,
name: existing.name || fresh.name,
city: getText(existing.city) || getText(fresh.city) || "Houston",
address: existing.address || fresh.address,
cuisine: existing.cuisine || fresh.cuisine,
hours: existing.hours && typeof existing.hours === "object" ? existing.hours : shape.template.hours || existing.hours,
image: existing.image || shape.template.image || "/placeholder.svg",
items: Array.from(map.values()),
lastVerified: new Date().toISOString(),
};
return {
merged: normalizeRestaurantSchema(combined, shape),
added,
returnedCount: newDishes.length,
};
}
async function main() {
const { prefix, suffix, menus } = loadExistingMenus();
const shape = detectSchemaShape(menus);
console.log("Detected schema shape:", JSON.stringify({
restNameLoc: shape.restNameLoc,
restCuisineLoc: shape.restCuisineLoc,
dishNameLoc: shape.dishNameLoc,
dishCatLoc: shape.dishCatLoc,
dishDescLoc: shape.dishDescLoc,
}));
// Immediately repair any restaurants broken by previous runs so the frontend loads cleanly
for (let i = 0; i < menus.length; i++) {
menus[i] = normalizeRestaurantSchema(menus[i], shape);
}
const progress = readJson(PROGRESS_FILE, { totalRuns: 0, totalItemsAdded: 0, areaIndex: 0 });
const existingKeys = new Set(menus.map(keyOf));
let unseen = readJson(QUEUE_FILE, []).filter((q) => getText(q?.name) && !existingKeys.has(keyOf(q)));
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
const { merged, added, returnedCount } = mergeRestaurant(d, fresh, shape);
if (merged.items.length === 0) {
console.warn("  WARNING: 0 dishes for " + label + " (raw: " + returnedCount + ").");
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
console.log("  SAVED " + getText(merged.name) + ": " + merged.items.length + " total items (+" + added + " new).");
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
