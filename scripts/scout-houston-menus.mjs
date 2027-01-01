import fs from "node:fs";
import path from "node:path";

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("Missing GEMINI_API_KEY environment variable.");
  process.exit(1);
}

const MENU_FILE = path.resolve("src/data/houstonMenus.ts");
const QUEUE_FILE = path.resolve("scripts/restaurant-queue.json");
const PROGRESS_FILE = path.resolve("scripts/texas-progress.json");

const BATCH_SIZE = 15;
const REFRESH_DAYS = 30;
const MIN_COMPLETE_ITEMS = 15;

const TEXAS_AREAS = [
  "Chinatown Bellaire Blvd Houston TX 77036",
  "Montrose Houston TX 77006",
  "The Heights Houston TX 77008",
  "Midtown Houston TX 77002",
  "Galleria Uptown Houston TX 77056",
  "East Downtown EaDo Houston TX 77003",
  "Museum District Rice Village Houston TX 77005",
  "Spring Branch Long Point Houston TX 77055",
  "Sharpstown Southwest Houston TX 77074",
  "Memorial Energy Corridor Houston TX 77079",
  "Katy TX 77494",
  "Sugar Land TX 77479",
  "Pearland TX 77584",
  "The Woodlands TX 77380",
  "Pasadena TX 77502",
  "Austin Downtown South Congress TX 78704",
  "Dallas Deep Ellum Uptown TX 75226",
  "San Antonio River Walk Pearl TX 78215",
];

const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-3.5-flash",
];

const VALID_TAGS = new Set(["vegetarian", "vegan", "gluten-free", "halal"]);
const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function slugify(str) {
  return (
    String(str || "item")
      .replace(/^\/?restaurants\//i, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "item"
  );
}

function toLocalizedText(val) {
  if (val && typeof val === "object" && "en" in val) {
    const en = String(val.en || "");
    return {
      en,
      es: String(val.es || en),
      "zh-CN": String(val["zh-CN"] || en),
      vi: String(val.vi || en),
      tl: String(val.tl || en),
    };
  }
  const text = String(val || "");
  return { en: text, es: text, "zh-CN": text, vi: text, tl: text };
}

function normalizeHours(rawHours) {
  if (!rawHours || typeof rawHours !== "object") return null;
  const out = {};
  let hasAny = false;
  for (const day of DAY_KEYS) {
    const entry = rawHours[day];
    if (entry && typeof entry === "object" && entry.open && entry.close) {
      out[day] = { open: String(entry.open), close: String(entry.close) };
      hasAny = true;
    } else {
      out[day] = null;
    }
  }
  return hasAny ? out : null;
}

function toStrictRestaurantMenu(raw) {
  const categories = Array.isArray(raw.categories)
    ? raw.categories
        .map((cat, cIdx) => {
          const catNameEn =
            typeof cat?.name === "object" ? cat.name.en : cat?.name;
          const items = Array.isArray(cat?.items)
            ? cat.items
                .filter(
                  (it) => it && (it.name?.en || typeof it.name === "string")
                )
                .map((it, iIdx) => {
                  const itemNameEn =
                    typeof it.name === "object" ? it.name.en : it.name;
                  const rawTags = it.dietaryTags || it.dietary || [];
                  const dietaryTags = Array.isArray(rawTags)
                    ? rawTags
                        .map((t) => String(t).toLowerCase().trim())
                        .filter((t) => VALID_TAGS.has(t))
                    : [];

                  return {
                    id: it.id
                      ? slugify(it.id)
                      : slugify(itemNameEn) + "-" + (iIdx + 1),
                    name: toLocalizedText(it.name),
                    description: toLocalizedText(it.description),
                    price:
                      typeof it.price === "number" && !Number.isNaN(it.price)
                        ? it.price
                        : null,
                    dietaryTags,
                    imageUrl:
                      typeof it.imageUrl === "string" &&
                      it.imageUrl.startsWith("http")
                        ? it.imageUrl
                        : null,
                    imageAlt: it.imageAlt ? toLocalizedText(it.imageAlt) : null,
                  };
                })
            : [];

          return {
            id: cat?.id
              ? slugify(cat.id)
              : slugify(catNameEn) + "-" + (cIdx + 1),
            name: toLocalizedText(cat?.name || "Menu"),
            items,
          };
        })
        .filter((c) => c.items.length > 0)
    : [];

  return {
    id: slugify(raw.id || raw.name + "-" + (raw.city || "tx")),
    name: String(raw.name || "Unknown Restaurant").trim(),
    city: String(raw.city || "Houston").trim(),
    state: "TX",
    neighborhood: String(raw.neighborhood || "").trim(),
    zip: String(raw.zip || "").trim(),
    address: String(raw.address || "").trim(),
    phone: String(raw.phone || "").trim(),
    openingHours: normalizeHours(raw.openingHours),
    lastVerified: new Date().toISOString().slice(0, 10),
    sourceUrl:
      typeof raw.sourceUrl === "string" && raw.sourceUrl.startsWith("http")
        ? raw.sourceUrl
        : null,
    isPlaceholder: false,
    categories,
  };
}

async function callGemini(prompt, enableSearch = true) {
  let lastError = null;
  const host = ["generativelanguage", "googleapis", "com"].join(".");
  const searchModes = enableSearch ? [true, false] : [false];

  for (const model of MODELS) {
    const endpoint =
      "https://" + host + "/v1beta/models/" + model + ":generateContent?key=" + API_KEY;
    for (const useSearch of searchModes) {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const body = {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              maxOutputTokens: 65536,
            },
          };
          if (useSearch) {
            body.tools = [{ googleSearch: {} }];
          }

          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });

          if (res.status === 429 || res.status === 503) {
            await sleep(2500 * attempt);
            continue;
          }
          if (!res.ok) {
            throw new Error("HTTP " + res.status + ": " + (await res.text()));
          }

          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (!text) throw new Error("Empty model response");
          return JSON.parse(text);
        } catch (err) {
          lastError = err;
          await sleep(1500 * attempt);
        }
      }
    }
  }
  throw lastError || new Error("All Gemini models failed");
}

function loadJson(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
  } catch {}
  return fallback;
}

function saveJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function loadExistingMenus() {
  if (!fs.existsSync(MENU_FILE)) return [];
  const raw = fs.readFileSync(MENU_FILE, "utf8");
  const marker = "export const houstonMenus: RestaurantMenu[] =";
  const idx = raw.indexOf(marker);
  if (idx === -1) return [];
  const jsonPart = raw
    .slice(idx + marker.length)
    .trim()
    .replace(/;\s*$/, "");
  try {
    const parsed = JSON.parse(jsonPart);
    return Array.isArray(parsed)
      ? parsed.filter((m) => m && !m.isPlaceholder).map(toStrictRestaurantMenu)
      : [];
  } catch {
    return [];
  }
}

function countItems(menu) {
  return (menu.categories || []).reduce(
    (sum, c) => sum + (c.items?.length || 0),
    0
  );
}

function isStale(lastVerified) {
  if (!lastVerified) return true;
  const diffMs = Date.now() - new Date(lastVerified).getTime();
  return diffMs > REFRESH_DAYS * 24 * 60 * 60 * 1000;
}

async function discoverRestaurants(area) {
  const prompt = [
    "List 15 real, currently operating restaurants in " + area + ".",
    "Return ONLY a JSON array of objects with exact keys:",
    '[{"name": "string", "city": "string", "neighborhood": "string", "zip": "string", "address": "string"}]',
  ].join("\n");
  const list = await callGemini(prompt, true);
  return Array.isArray(list) ? list : [];
}

async function scoutFullMenu(target) {
  const locationText = target.address || (target.city || "Houston") + ", TX";
  const prompt = [
    'Find the official public menu, address, phone number, website URL, and opening hours for "' +
      target.name +
      '" at "' +
      locationText +
      '".',
    "Extract as many real menu items and exact USD prices as available (at least 20 items across categories like Appetizers, Entrees, Drinks, and Desserts if available).",
    "Never invent prices—use null if a price is not listed.",
    'Use 24-hour "HH:MM" format for openingHours (or null if closed that day).',
    'Allowed dietaryTags values ONLY: "vegetarian", "vegan", "gluten-free", "halal".',
    "Translate every category name, item name, and item description into English (en), Spanish (es), Simplified Chinese (zh-CN), Vietnamese (vi), and Tagalog (tl).",
    "",
    "Return ONLY a JSON object with this exact structure:",
    "{",
    '  "name": ' + JSON.stringify(target.name) + ",",
    '  "city": ' + JSON.stringify(target.city || "Houston") + ",",
    '  "state": "TX",',
    '  "neighborhood": ' + JSON.stringify(target.neighborhood || "") + ",",
    '  "zip": ' + JSON.stringify(target.zip || "") + ",",
    '  "address": ' + JSON.stringify(target.address || "") + ",",
    '  "phone": "(XXX) XXX-XXXX",',
    '  "sourceUrl": "https://...",',
    '  "openingHours": {',
    '    "mon": { "open": "11:00", "close": "22:00" },',
    '    "tue": { "open": "11:00", "close": "22:00" },',
'    "wed": { "open": "11:00", "close": "22:00" },',
'    "thu": { "open": "11:00", "close": "22:00" },',
'    "fri": { "open": "11:00", "close": "23:00" },',
'    "sat": { "open": "11:00", "close": "23:00" },',
'    "sun": null',
"  },",
'  "categories": [',
"    {",
'      "name": { "en": "Appetizers", "es": "Entradas", "zh-CN": "开胃菜", "vi": "Khai vị", "tl": "Pampagana" },',
'      "items": [',
"        {",
'          "name": { "en": "...", "es": "...", "zh-CN": "...", "vi": "...", "tl": "..." },',
'          "description": { "en": "...", "es": "...", "zh-CN": "...", "vi": "...", "tl": "..." },',
'          "price": 12.99,',
'          "dietaryTags": ["gluten-free"]',
"        }",
"      ]",
"    },",
"    {",
'      "name": { "en": "Entrees", "es": "Platos principales", "zh-CN": "主菜", "vi": "Món chính", "tl": "Pangunahing ulam" },',
'      "items": []',
"    },",
"    {",
'      "name": { "en": "Drinks", "es": "Bebidas", "zh-CN": "饮料", "vi": "Đồ uống", "tl": "Inumin" },',
'      "items": []',
"    }",
"  ]",
"}",
].join("\n");
const raw = await callGemini(prompt, true);
return toStrictRestaurantMenu({ ...target, ...raw });
}
function writeMenusFile(menus) {
const lines = [
'import type { LocalizedText } from "./translations";',
"",
'export const DIETARY_TAGS = ["vegetarian", "vegan", "gluten-free", "halal"] as const;',
"export type DietaryTag = (typeof DIETARY_TAGS)[number];",
"",
'export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;',
"export type DayKey = (typeof DAY_KEYS)[number];",
"",
"export interface DayHours {",
"  open: string;",
"  close: string;",
"}",
"",
"export type OpeningHours = Record<DayKey, DayHours | null>;",
"",
"export interface MenuItem {",
"  id: string;",
"  name: LocalizedText;",
"  description: LocalizedText;",
"  price: number | null;",
"  dietaryTags: DietaryTag[];",
"  imageUrl: string | null;",
"  imageAlt: LocalizedText | null;",
"}",
"",
"export interface MenuCategory {",
"  id: string;",
"  name: LocalizedText;",
"  items: MenuItem[];",
"}",
"",
"export interface RestaurantMenu {",
"  id: string;",
"  name: string;",
"  city: string;",
"  state: string;",
"  neighborhood: string;",
"  zip: string;",
"  address: string;",
"  phone: string;",
"  openingHours: OpeningHours | null;",
"  lastVerified: string | null;",
"  sourceUrl: string | null;",
"  isPlaceholder: boolean;",
"  categories: MenuCategory[];",
"}",
"",
"export const houstonMenus: RestaurantMenu[] = " +
JSON.stringify(menus, null, 2) +
";",
"",
];
fs.mkdirSync(path.dirname(MENU_FILE), { recursive: true });
fs.writeFileSync(MENU_FILE, lines.join("\n"), "utf8");
}
async function main() {
const existingMenus = loadExistingMenus();
const menuMap = new Map(existingMenus.map((m) => [m.id, m]));
let queue = loadJson(QUEUE_FILE, []);
const progress = loadJson(PROGRESS_FILE, { areaIndex: 0 });
if (queue.length < BATCH_SIZE) {
const area = TEXAS_AREAS[progress.areaIndex % TEXAS_AREAS.length];
console.log("Discovering restaurants in: " + area);
const discovered = await discoverRestaurants(area);
const seenIds = new Set([
...menuMap.keys(),
...queue.map((q) => slugify(q.name + "-" + (q.city || "tx"))),
]);
for (const r of discovered) {
if (!r?.name) continue;
const id = slugify(r.name + "-" + (r.city || "tx"));
if (!seenIds.has(id)) {
queue.push(r);
seenIds.add(id);
}
}
progress.areaIndex = (progress.areaIndex + 1) % TEXAS_AREAS.length;
saveJson(PROGRESS_FILE, progress);
}
const refreshTargets = existingMenus.filter(
(m) => isStale(m.lastVerified) || countItems(m) < MIN_COMPLETE_ITEMS
);
const batch = [];
while (batch.length < BATCH_SIZE && queue.length > 0) {
batch.push(queue.shift());
}
for (const r of refreshTargets) {
if (batch.length >= BATCH_SIZE) break;
batch.push(r);
}
console.log("Scouting " + batch.length + " restaurants this run...");
for (const target of batch) {
try {
const fullMenu = await scoutFullMenu(target);
if (countItems(fullMenu) > 0) {
menuMap.set(fullMenu.id, fullMenu);
console.log(
"Saved: " + fullMenu.name + " (" + countItems(fullMenu) + " items)"
);
}
await sleep(1200);
} catch (err) {
console.error("Failed " + target.name + ":", err.message);
}
}
saveJson(QUEUE_FILE, queue);
writeMenusFile(Array.from(menuMap.values()));
console.log(
"Done. Total verified restaurants in houstonMenus.ts: " + menuMap.size
);
}
main().catch((err) => {
console.error(err);
process.exit(1);
});
