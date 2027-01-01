import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const MENUS_FILE = path.join(ROOT_DIR, "src", "data", "houstonMenus.ts");
const QUEUE_FILE = path.join(ROOT_DIR, "scripts", "restaurant-queue.json");
const PROGRESS_FILE = path.join(ROOT_DIR, "scripts", "texas-progress.json");

const BATCH_SIZE = 15;
const REFRESH_SLOTS = 8;
const REFRESH_DAYS = 7;
const API_KEY = process.env.GEMINI_API_KEY;
const MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash"];

if (!API_KEY) {
  console.error("Missing GEMINI_API_KEY environment variable.");
  process.exit(1);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function readJson(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
  } catch (err) {
    console.warn("Could not read " + filePath + ", using fallback:", err.message);
  }
  return fallback;
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function extractArraySpan(source) {
  const marker = /export\s+const\s+houstonMenus\b[^=]*=\s*/;
  const match = marker.exec(source);
  if (!match) {
    throw new Error("Could not find 'export const houstonMenus =' in src/data/houstonMenus.ts");
  }

  const startIdx = source.indexOf("[", match.index + match[0].length);
  if (startIdx === -1) {
    throw new Error("Could not find opening '[' for houstonMenus array.");
  }

  let depth = 0;
  let inString = false;
  let quoteChar = "";
  let escaped = false;

  for (let i = startIdx; i < source.length; i++) {
    const ch = source[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === quoteChar) {
        inString = false;
      }
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") {
      inString = true;
      quoteChar = ch;
    } else if (ch === "[") {
      depth++;
    } else if (ch === "]") {
      depth--;
      if (depth === 0) {
        return { startIdx, endIdx: i + 1 };
      }
    }
  }
  throw new Error("Unclosed '[' in houstonMenus array.");
}

function loadExistingMenus() {
  if (!fs.existsSync(MENUS_FILE)) {
    return { prefix: "export const houstonMenus = ", suffix: ";\n", menus: [] };
  }

  const source = fs.readFileSync(MENUS_FILE, "utf8");
  const { startIdx, endIdx } = extractArraySpan(source);
  const arrayLiteral = source.slice(startIdx, endIdx);

  const sandbox = {
    hours: (...args) => (args.length === 1 ? args[0] : args.join(" | ")),
    L: (en) => en,
    item: (obj) => obj,
  };

  const proxySandbox = new Proxy(sandbox, {
    has: () => true,
    get: (target, prop) => {
      if (prop in target) return target[prop];
      if (typeof prop === "symbol") return undefined;
      return String(prop);
    },
  });

  const menus = vm.runInNewContext("(" + arrayLiteral + ")", proxySandbox);
  return {
    prefix: source.slice(0, startIdx),
    suffix: source.slice(endIdx),
    menus: Array.isArray(menus) ? menus : [],
  };
}

function saveMenusFile(prefix, suffix, menus) {
  const updatedSource = prefix + JSON.stringify(menus, null, 2) + suffix;
  fs.writeFileSync(MENUS_FILE, updatedSource, "utf8");
}

async function callGeminiWithRetry(prompt, maxRetries = 4) {
  const apiHost = ["https://generativelanguage", "googleapis", "com"].join(".");

  for (const model of MODELS) {
    const endpoint = apiHost + "/v1beta/models/" + model + ":generateContent?key=" + API_KEY;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
        });

        if (res.status === 429 || res.status === 503) {
          const waitMs = attempt * 6000;
          console.warn(
            "[" + model + "] HTTP " + res.status + " (attempt " + attempt + "/" + maxRetries + "). Waiting " + waitMs / 1000 + "s..."
          );
          await sleep(waitMs);
          continue;
        }

        if (!res.ok) {
          const errText = await res.text();
          throw new Error("HTTP " + res.status + ": " + errText);
        }

        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        return JSON.parse(rawText);
      } catch (err) {
        console.warn("[" + model + "] Attempt " + attempt + " failed: " + err.message);
        if (attempt < maxRetries) await sleep(attempt * 4000);
      }
    }
    console.warn("Switching fallback model after " + model + " failed...");
  }
  throw new Error("All Gemini models failed after retries.");
}

function buildMenuPrompt(restaurant) {
  const existingItems = Array.isArray(restaurant.items) ? restaurant.items : [];
  const existingNames = existingItems.map((i) => i.name).filter(Boolean).join(", ");

  const lines = [
    "You are building a 100% complete, unabridged replica of the full restaurant menu for:",
    'Name: "' + restaurant.name + '"',
    'City/Area: "' + (restaurant.city || "Texas") + '"',
    'Address: "' + (restaurant.address || "") + '"',
    'Cuisine: "' + (restaurant.cuisine || "") + '"',
  ];

  if (existingNames) {
    lines.push(
      "ALREADY SAVED ITEMS ON OUR SITE (Keep all valid ones and find EVERY SINGLE MISSING DISH, SIDE, DRINK, AND CATEGORY): " +
        existingNames
    );
  }

  lines.push(
    "Systematically check and extract EVERY SINGLE ITEM across all menu sections:",
    "1. Appetizers, Starters & Small Plates",
    "2. Soups & Salads",
    "3. Main Entrees, House Specialties, Platters & Combos",
    "4. Tacos, Burgers, Sandwiches, Wraps, Pizza, or Pasta (if applicable)",
    "5. Sides, Add-Ons & Extras",
    "6. Kids Menu & Lunch Specials",
    "7. Desserts & Pastries",
    "8. All Beverages (Soft drinks, iced teas, coffees, juices, smoothies, mocktails, beer/wine if listed)",
    "Strict Rules:",
    "- Do NOT summarize or limit to popular items; include every dish and drink available on their official website, Toast, Square, Clover, DoorDash, UberEats, or Grubhub menu.",
    "- Include exact prices as numbers (e.g., 12.99) if listed; if a price is unknown, use null (never invent prices).",
    "- Return ONLY valid JSON with keys: name, city, state, address, cuisine, hours, items (array of objects with name, category, price, description, dietary)."
  );

  return lines.join("\n");
}

function mergeRestaurantData(existing, fresh) {
  const itemMap = new Map();

  for (const oldItem of existing.items || []) {
    if (!oldItem?.name) continue;
    itemMap.set(oldItem.name.trim().toLowerCase(), oldItem);
  }

  let newlyAdded = 0;
  for (const newItem of fresh.items || []) {
    if (!newItem?.name) continue;
    const key = newItem.name.trim().toLowerCase();
    const prev = itemMap.get(key);
    if (!prev) newlyAdded++;

    itemMap.set(key, {
      ...prev,
      ...newItem,
      price: newItem.price ?? prev?.price ?? null,
      description: newItem.description || prev?.description || "",
      category: newItem.category || prev?.category || "Main Menu",
    });
  }

  return {
    merged: {
      ...existing,
      ...fresh,
      id: existing.id || slugify((fresh.name || existing.name) + "-" + (fresh.city || existing.city || "tx")),
      items: Array.from(itemMap.values()),
      lastVerified: new Date().toISOString(),
    },
    newlyAdded,
  };
}

async function processSingleRestaurant(entry, existingMenus, menuIndexMap, processedQueueKeys) {
  const target = entry.data;
  console.log("[" + entry.mode + "] Scouting full menu for: " + target.name + " (" + (target.city || "TX") + ")...");

  try {
    const prompt = buildMenuPrompt(target);
    const freshData = await callGeminiWithRetry(prompt);
    const { merged, newlyAdded } = mergeRestaurantData(target, freshData);

    const lookupKey =
      target.id || (target.name || "").trim().toLowerCase() + "|" + (target.city || "").trim().toLowerCase();

    if (menuIndexMap.has(lookupKey)) {
      existingMenus[menuIndexMap.get(lookupKey)] = merged;
    } else {
      existingMenus.push(merged);
      menuIndexMap.set(merged.id, existingMenus.length - 1);
    }

    if (entry.mode === "NEW") {
      processedQueueKeys.add((target.name || "").trim().toLowerCase() + "|" + (target.city || "").trim().toLowerCase());
    }

    console.log(
      "  Saved " + merged.name + ": " + merged.items.length + " total items (+" + newlyAdded + " new items added)."
    );
    return newlyAdded;
  } catch (err) {
    console.error("  Failed to scout " + target.name + ":", err.message);
    return 0;
  }
}

async function main() {
  console.log("Loading existing menus and queue...");
  const { prefix, suffix, menus: existingMenus } = loadExistingMenus();
  const queue = readJson(QUEUE_FILE, []);
  const progress = readJson(PROGRESS_FILE, { totalRuns: 0, totalItemsAdded: 0 });

  const now = Date.now();
  const weekCutoff = now - REFRESH_DAYS * 24 * 60 * 60 * 1000;

  const dueForRefresh = existingMenus
    .filter((r) => !r.lastVerified || new Date(r.lastVerified).getTime() < weekCutoff)
    .sort((a, b) => {
      if (!a.lastVerified) return -1;
      if (!b.lastVerified) return 1;
      return new Date(a.lastVerified) - new Date(b.lastVerified);
    });

const refreshBatch = dueForRefresh.slice(0, REFRESH_SLOTS);
const existingKeys = new Set(
existingMenus.map((r) => (r.name || "").trim().toLowerCase() + "|" + (r.city || "").trim().toLowerCase())
);
const unseenQueue = queue.filter(
(q) => !existingKeys.has((q.name || "").trim().toLowerCase() + "|" + (q.city || "").trim().toLowerCase())
);
const newSlots = Math.max(0, BATCH_SIZE - refreshBatch.length);
const newBatch = unseenQueue.slice(0, newSlots);
const currentBatch = [
...refreshBatch.map((r) => ({ data: r, mode: "REFRESH" })),
...newBatch.map((r) => ({ data: r, mode: "NEW" })),
];
if (currentBatch.length === 0) {
console.log("No restaurants due for refresh and queue is empty. Exiting.");
return;
console.log(
"Batch ready: " + refreshBatch.length + " existing menus to complete/verify + " + newBatch.length + " new restaurants."
const menuIndexMap = new Map();
existingMenus.forEach((m, idx) => {
const key = m.id || (m.name || "").trim().toLowerCase() + "|" + (m.city || "").trim().toLowerCase();
menuIndexMap.set(key, idx);
const processedQueueKeys = new Set();
let runItemsAdded = 0;
for (const entry of currentBatch) {
const added = await processSingleRestaurant(entry, existingMenus, menuIndexMap, processedQueueKeys);
runItemsAdded += added;
await sleep(4500);

saveMenusFile(prefix, suffix, existingMenus);
const updatedQueue = unseenQueue.filter(
(q) => !processedQueueKeys.has((q.name || "").trim().toLowerCase() + "|" + (q.city || "").trim().toLowerCase())
);
writeJson(QUEUE_FILE, updatedQueue);
progress.totalRuns = (progress.totalRuns || 0) + 1;
progress.totalItemsAdded = (progress.totalItemsAdded || 0) + runItemsAdded;
progress.lastRun = new Date().toISOString();
writeJson(PROGRESS_FILE, progress);
console.log(
"Done! Total restaurants in houstonMenus.ts: " + existingMenus.length + ". Items added this run: " + runItemsAdded + "."
);
main().catch((err) => {
console.error("Fatal script error:", err);
process.exit(1);
