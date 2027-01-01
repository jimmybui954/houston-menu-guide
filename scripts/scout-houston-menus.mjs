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
const REFRESH_SLOTS = 8; // Always double-check 8 existing restaurants on EVERY run
const API_KEY = process.env.GEMINI_API_KEY;
const MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash"];
const TX_AREAS = ["Houston", "Austin", "Dallas", "San Antonio", "Fort Worth", "El Paso", "Plano", "Arlington", "Corpus Christi", "Katy", "Sugar Land", "The Woodlands", "Frisco", "Round Rock", "Fredericksburg"];

if (!API_KEY) { console.error("Missing GEMINI_API_KEY"); process.exit(1); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slugify = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const keyOf = (r) => (r.name || "").trim().toLowerCase() + "|" + (r.city || "").trim().toLowerCase();

function readJson(p, fb) {
  try { return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : fb; } catch { return fb; }
}
function writeJson(p, d) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(d, null, 2) + "\n", "utf8");
}

function loadExistingMenus() {
  if (!fs.existsSync(MENUS_FILE)) return { prefix: "export const houstonMenus = ", suffix: ";\n", menus: [] };
  const src = fs.readFileSync(MENUS_FILE, "utf8");
  const m = /export\s+const\s+houstonMenus\b[^=]*=\s*/.exec(src);
  if (!m) throw new Error("Missing 'export const houstonMenus =' in houstonMenus.ts");
  const start = src.indexOf("[", m.index + m[0].length);
  let depth = 0, inStr = false, q = "", esc = false, end = -1;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (inStr) { esc ? (esc = false) : c === "\\" ? (esc = true) : c === q && (inStr = false); continue; }
    if (c === '"' || c === "'" || c === "`") { inStr = true; q = c; }
    else if (c === "[") depth++;
    else if (c === "]" && --depth === 0) { end = i + 1; break; }
  }
  const sandbox = new Proxy(
    { hours: (...a) => a.join(" | "), L: (en) => en, item: (o) => o },
    { has: () => true, get: (t, p) => (p in t ? t[p] : typeof p === "symbol" ? undefined : String(p)) }
  );
  const menus = vm.runInNewContext("(" + src.slice(start, end) + ")", sandbox);
  return { prefix: src.slice(0, start), suffix: src.slice(end), menus: Array.isArray(menus) ? menus : [] };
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
            generationConfig: { temperature: 0.1, responseMimeType: "application/json" },
          }),
        });
        if (res.status === 429 || res.status === 503) { await sleep(attempt * 6000); continue; }
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        return JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}");
      } catch (e) {
        if (attempt < 4) await sleep(attempt * 4000);
      }
    }
  }
  throw new Error("All Gemini models failed.");
}

async function refillQueueIfLow(unseen, existingKeys, progress) {
  if (unseen.length >= 25) return unseen;
  const idx = (progress.areaIndex || 0) % TX_AREAS.length;
  const area = TX_AREAS[idx];
  progress.areaIndex = idx + 1;
  console.log("Queue low (" + unseen.length + "). Scouting 40 real restaurants in " + area + ", TX...");
  try {
    const res = await callGemini(
      'List 40 real, well-known and local restaurants in "' + area + ', Texas" with publicly available menus. Return ONLY JSON: { "restaurants": [{ "name": "Exact Restaurant Name", "city": "' + area + '", "address": "Street address if known", "cuisine": "Cuisine" }] }'
    );
    const added = (res.restaurants || []).filter((r) => r?.name && !existingKeys.has(keyOf(r)));
    return [...unseen, ...added];
  } catch (e) {
    console.warn("Queue refill failed:", e.message);
    return unseen;
  }
}

function buildPrompt(r) {
  const saved = (r.items || []).map((i) => i.name + (i.price != null ? " ($" + i.price + ")" : "")).join(", ");
  return [
    'Audit and build an EXACT, 100% complete match to the publicly available menu for "' + r.name + '" in "' + (r.city || "Texas") + '" (' + (r.address || "") + ").",
    saved ? "CURRENTLY SAVED ITEMS (Verify accuracy, update changed prices/descriptions, and find EVERY SINGLE MISSING ITEM): " + saved : "",
    "Cross-check ALL public menu categories: Appetizers/Starters, Soups/Salads, Main Entrees/Specialties, Tacos/Burgers/Sandwiches/Pizza/Pasta, Sides/Add-ons/Sauces, Kids/Lunch Specials, Desserts, and ALL Beverages (sodas, teas, coffees, juices, smoothies, mocktails).",
    "Strict Rules: Never summarize or omit items. Match exact public dish names and numeric prices (use null if unlisted). Return ONLY JSON: { name, city, state, address, cuisine, hours, items: [{ name, category, price, description, dietary }] }.",
  ].filter(Boolean).join("\n");
}

function mergeRestaurant(existing, fresh) {
  const map = new Map();
  for (const old of existing.items || []) if (old?.name) map.set(old.name.trim().toLowerCase(), old);
  let added = 0;
  for (const item of fresh.items || []) {
    if (!item?.name) continue;
    const k = item.name.trim().toLowerCase();
    const prev = map.get(k);
    if (!prev) added++;
    map.set(k, { ...prev, ...item, price: item.price ?? prev?.price ?? null, description: item.description || prev?.description || "", category: item.category || prev?.category || "Main Menu" });
  }
  return {
    merged: { ...existing, ...fresh, id: existing.id || slugify((fresh.name || existing.name) + "-" + (fresh.city || existing.city || "tx")), items: Array.from(map.values()), lastVerified: new Date().toISOString() },
    added,
  };
}

async function main() {
  const { prefix, suffix, menus } = loadExistingMenus();
  const progress = readJson(PROGRESS_FILE, { totalRuns: 0, totalItemsAdded: 0, areaIndex: 0 });
  const existingKeys = new Set(menus.map(keyOf));
  let unseen = readJson(QUEUE_FILE, []).filter((q) => !existingKeys.has(keyOf(q)));

  unseen = await refillQueueIfLow(unseen, existingKeys, progress);

  // ALWAYS take the 8 least-recently-verified existing restaurants on EVERY run (no 7-day wait)
  const sortedExisting = [...menus].sort((a, b) => {
    if (!a.lastVerified && !b.lastVerified) return 0;
    if (!a.lastVerified) return -1;
    if (!b.lastVerified) return 1;
    return new Date(a.lastVerified) - new Date(b.lastVerified);
  });

  const refreshBatch = sortedExisting.slice(0, REFRESH_SLOTS);
  const newBatch = unseen.slice(0, Math.max(0, BATCH_SIZE - refreshBatch.length));
  const batch = [...refreshBatch.map((d) => ({ d, m: "AUDIT" })), ...newBatch.map((d) => ({ d, m: "NEW" }))];

  console.log("Run batch: " + refreshBatch.length + " full menu audits + " + newBatch.length + " new restaurants.");
  const idxMap = new Map(menus.map((m, i) => [m.id || keyOf(m), i]));
  const doneKeys = new Set();
  let totalAdded = 0;

  for (const { d, m } of batch) {
    console.log("[" + m + "] " + d.name + " (" + (d.city || "TX") + ")...");
    try {
      const fresh = await callGemini(buildPrompt(d));
      const { merged, added } = mergeRestaurant(d, fresh);
      const lk = d.id || keyOf(d);
      if (idxMap.has(lk)) menus[idxMap.get(lk)] = merged;
      else { menus.push(merged); idxMap.set(merged.id, menus.length - 1); }
      if (m === "NEW") doneKeys.add(keyOf(d));
      totalAdded += added;
      console.log("  Saved " + merged.name + ": " + merged.items.length + " items (+" + added + " new).");
    } catch (e) { console.error("  Failed " + d.name + ":", e.message); }
    await sleep(4500);
  }

  fs.writeFileSync(MENUS_FILE, prefix + JSON.stringify(menus, null, 2) + suffix, "utf8");
  writeJson(QUEUE_FILE, unseen.filter((q) => !doneKeys.has(keyOf(q))));
  writeJson(PROGRESS_FILE, { ...progress, totalRuns: (progress.totalRuns || 0) + 1, totalItemsAdded: (progress.totalItemsAdded || 0) + totalAdded, lastRun: new Date().toISOString() });
  console.log("Done! Total restaurants: " + menus.length + ". Items added this run: " + totalAdded);
}

main().catch((e) => { console.error("Fatal:", e); process.exit(1); });
