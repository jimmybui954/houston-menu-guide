import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const MENU_FILE = path.resolve('src/data/houstonMenus.ts');
const PUBLIC_MENUS_DIR = path.resolve('public/menus');
const QUEUE_FILE = path.resolve('scripts/restaurant-queue.json');
const PROGRESS_FILE = path.resolve('scripts/texas-progress.json');

const BATCH_SIZE = 6;
const REFRESH_DAYS = 30;
const MIN_COMPLETE_ITEMS = 15;

const MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-3.5-flash',
];

const MENU_SECTIONS = [
  {
    page: 1,
    sectionTitle: 'Appetizers, Soups & Salads',
    queryHint: 'Appetizers, Starters, Small Plates, Empanadas, Soups and Salads',
  },
  {
    page: 2,
    sectionTitle: 'Main Entrees & Grill',
    queryHint: 'Main Entrees, Steaks, Seafood, Chicken, Pork and Grilled Specialties',
  },
  {
    page: 3,
    sectionTitle: 'Noodles, Rice, Handhelds & Sides',
    queryHint: 'Noodles, Ramen, Fried Rice, Pasta, Sandwiches, Burgers, Tacos and Sides',
  },
  {
    page: 4,
    sectionTitle: 'Beverages & Desserts',
    queryHint: 'Drinks, Cocktails, Beer, Wine, Coffee, Tea, Desserts and Pastries',
  },
];

const TEXAS_AREAS = [
  'Chinatown Bellaire Blvd Houston TX 77036',
  'Montrose Houston TX 77006',
  'The Heights Houston TX 77008',
  'Midtown Houston TX 77002',
  'Galleria Uptown Houston TX 77056',
  'East Downtown EaDo Houston TX 77003',
  'Museum District Rice Village Houston TX 77005',
  'Spring Branch Long Point Houston TX 77055',
  'Sharpstown Southwest Houston TX 77074',
  'Memorial Energy Corridor Houston TX 77079',
  'Katy Asian Town Katy TX 77449',
  'Sugar Land Town Square TX 77479',
  'Pearland TX 77584',
  'The Woodlands TX 77380',
  'Clear Lake Webster TX 77598',
  'Pasadena TX 77502',
  'Downtown Austin TX 78701',
  'South Congress Austin TX 78704',
  'North Austin Domain TX 78758',
  'Deep Ellum Dallas TX 75226',
  'Uptown Dallas TX 75204',
  'Carrollton Koreatown TX 75006',
  'Plano Legacy West TX 75024',
  'Arlington TX 76010',
  'Fort Worth Stockyards TX 76164',
  'San Antonio River Walk TX 78205',
  'Pearl District San Antonio TX 78215',
  'El Paso TX 79901',
  'Corpus Christi TX 78401',
  'McAllen TX 78501',
  'Fredericksburg Hill Country TX 78624',
  'New Braunfels TX 78130',
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function readJsonSafe(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    console.warn('Could not parse ' + filePath + ':', err.message);
  }
  return fallback;
}

function writeJsonSafe(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function cleanJsonResponse(rawText) {
  let cleaned = String(rawText || '').trim();
  if (cleaned.startsWith('```json')) cleaned = cleaned.slice(7);
  else if (cleaned.startsWith('```')) cleaned = cleaned.slice(3);
  if (cleaned.endsWith('```')) cleaned = cleaned.slice(0, -3);
  cleaned = cleaned.trim();

  const firstBrace = cleaned.indexOf('{');
  const firstBracket = cleaned.indexOf('[');
  let start = -1;
  if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) start = firstBrace;
  else if (firstBracket !== -1) start = firstBracket;
  if (start > 0) cleaned = cleaned.slice(start);

  const lastBrace = cleaned.lastIndexOf('}');
  const lastBracket = cleaned.lastIndexOf(']');
  const end = Math.max(lastBrace, lastBracket);
  if (end !== -1 && end < cleaned.length - 1) cleaned = cleaned.slice(0, end + 1);

  return JSON.parse(cleaned);
}

async function callGeminiWithRetry(prompt, enableSearch = true) {
  const host = ['generativelanguage', 'googleapis', 'com'].join('.');
  let lastError = null;

  for (const model of MODELS) {
    const endpoint = 'https://' + host + '/v1beta/models/' + model + ':generateContent?key=' + API_KEY;
    const searchModes = enableSearch ? [true, false] : [false];

    for (const useSearch of searchModes) {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const body = {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.1, maxOutputTokens: 65536 },
          };
          if (useSearch) body.tools = [{ googleSearch: {} }];
          else body.generationConfig.responseMimeType = 'application/json';

          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          });

          if (res.status === 429 || res.status === 503) {
            await sleep(attempt * 4000);
            continue;
          }
          if (!res.ok) throw new Error('HTTP ' + res.status + ': ' + (await res.text()).slice(0, 200));

          const data = await res.json();
          const firstCandidate = Array.isArray(data?.candidates) ? data.candidates.at(0) : null;
          const parts = Array.isArray(firstCandidate?.content?.parts) ? firstCandidate.content.parts : new Array();
          const text = parts.map((p) => p.text || '').join('\n').trim();
          if (!text) throw new Error('Empty response from ' + model);
          return cleanJsonResponse(text);
        } catch (err) {
          lastError = err;
          await sleep(1200);
        }
      }
    }
  }
  throw lastError || new Error('All Gemini models failed.');
}

async function loadExistingMenus() {
  if (!fs.existsSync(MENU_FILE)) return new Array();
  try {
    const mod = await import(pathToFileURL(MENU_FILE).href + '?t=' + Date.now());
    if (Array.isArray(mod.houstonMenus)) return mod.houstonMenus;
  } catch {}
  const raw = fs.readFileSync(MENU_FILE, 'utf8');
  const match = raw.match(/export const houstonMenus[^=]*=\s*(\[[\s\S]*\]);?\s*$/);
  if (match && match.at(1)) {
    try {
      return JSON.parse(match.at(1));
    } catch {}
  }
  return new Array();
}

function saveMenusLightweight(menus) {
  fs.mkdirSync(path.dirname(MENU_FILE), { recursive: true });
  fs.mkdirSync(PUBLIC_MENUS_DIR, { recursive: true });

  const summaries = menus.map((r) => {
    const fullItems = Array.isArray(r.menu) ? r.menu : new Array();
    if (fullItems.length > 0) {
      writeJsonSafe(path.join(PUBLIC_MENUS_DIR, r.id + '.json'), {
        id: r.id,
        name: r.name,
        sourceNote: 'Factual public menu items and prices compiled from official restaurant listings.',
        menu: fullItems,
      });
    }
    return {
      id: r.id,
      name: r.name,
      cuisine: r.cuisine,
      neighborhood: r.neighborhood,
      city: r.city,
      state: r.state,
      zip: r.zip,
      address: r.address,
      phone: r.phone || '',
      hours: r.hours || '',
      dishCount: r.dishCount || fullItems.length,
      lastUpdated: r.lastUpdated || new Date().toISOString(),
      menu: new Array(),
    };
  });

  const header =
    '// Auto-generated lightweight directory index by scripts/scout-houston-menus.mjs\n' +
    'export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;\n\n' +
    'export const DIETARY_TAGS = [\n' +
    '  "vegan",\n' +
    '  "vegetarian",\n' +
    '  "gluten-free",\n' +
    '  "dairy-free",\n' +
    '  "nut-free",\n' +
    '  "halal",\n' +
    '  "kosher",\n' +
    '] as const;\n\n' +
    'export const houstonMenus = ' +
    JSON.stringify(summaries, null, 2) +
    ';\n';
  fs.writeFileSync(MENU_FILE, header, 'utf8');
}

async function discoverRestaurantsInArea(area) {
  const prompt =
    'Find 10 real, currently open restaurants in ' +
    area +
    '. Return ONLY a JSON array: [{"name":"Name","city":"City","state":"TX","zip":"77036","address":"Street, City, TX ZIP","phone":"(713) 555-0199","cuisine":"Cuisine"}]';
  const result = await callGeminiWithRetry(prompt, true);
  return Array.isArray(result) ? result : new Array();
}

async function scoutFullRestaurantMenu(candidate) {
  const locationLabel = [candidate.address, candidate.city, candidate.state, candidate.zip].filter(Boolean).join(', ');

  const metaPrompt =
    'Look up factual public contact details for restaurant "' +
    candidate.name +
    '" near ' +
    locationLabel +
    ' using its official website or public business directory. Return ONLY JSON: {"name":"Exact Name","cuisine":"Cuisine","neighborhood":"Neighborhood","city":"City","state":"TX","zip":"77002","address":"Full Street, City, TX ZIP","phone":"(713) 555-0199","hours":"Hours"}';
  const meta = await callGeminiWithRetry(metaPrompt, true);

  const dishMap = new Map();
  for (const sec of MENU_SECTIONS) {
    const passPrompt =
      'Find the official public menu items for "' +
      (meta?.name || candidate.name) +
      '" at ' +
      (meta?.address || locationLabel) +
      ' in the section: ' +
      sec.queryHint +
      '.\n' +
      'COPYRIGHT & FACTUAL RULES:\n' +
      '1. Use ONLY the restaurant official public menu or public listing data.\n' +
      '2. Extract ONLY factual dish names, prices, and objective factual ingredients (e.g., "Grilled beef, onions, bell peppers, flour tortilla"). Do NOT copy promotional prose, stories, or copyrighted marketing slogans.\n' +
      '3. Include up to 35 real items in this section.\n' +
      'Return ONLY a JSON array: [{"name":"Exact Dish Name","description":"Factual list of ingredients and cooking method","category":"' +
      sec.sectionTitle +
      '","page":' +
      sec.page +
      ',"price":"$12.99","dietary":["Vegetarian","Gluten-Free"]}]\n' +
'Tag applicable diets from: Vegan, Vegetarian, Gluten-Free, Keto, Paleo, Dairy-Free, Halal (use empty array if none).';
try {
const items = await callGeminiWithRetry(passPrompt, true);
if (Array.isArray(items)) {
for (const item of items) {
const dishName = String(item?.name || '').trim();
if (!dishName) continue;
const key = dishName.toLowerCase();
if (!dishMap.has(key)) {
dishMap.set(key, {
name: dishName,
description: String(item?.description || '').trim(),
category: sec.sectionTitle,
page: sec.page,
price:
typeof item?.price === 'number'
? '$' + item.price.toFixed(2)
: String(item?.price || 'Market Price').trim(),
dietary: Array.isArray(item?.dietary)
? item.dietary.map((d) => String(d).trim()).filter(Boolean)
: new Array(),
});
}
}
}
await sleep(1000);
} catch (err) {
console.warn('Section "' + sec.sectionTitle + '" failed for ' + candidate.name + ':', err.message);
}
}
const id = slugify((meta?.name || candidate.name) + '-' + (meta?.city || candidate.city || 'tx'));
const normalizedMenu = Array.from(dishMap.values()).map((item, idx) => ({
id: id + '-item-' + (idx + 1),
...item,
}));
return {
id,
name: String(meta?.name || candidate.name).trim(),
cuisine: String(meta?.cuisine || candidate.cuisine || 'Restaurant').trim(),
neighborhood: String(meta?.neighborhood || meta?.city || candidate.city || 'Texas').trim(),
city: String(meta?.city || candidate.city || 'Houston').trim(),
state: String(meta?.state || candidate.state || 'TX').trim(),
zip: String(meta?.zip || candidate.zip || '').trim(),
address: String(meta?.address || candidate.address || '').trim(),
phone: String(meta?.phone || candidate.phone || '').trim(),
hours: String(meta?.hours || '').trim(),
dishCount: normalizedMenu.length,
lastUpdated: new Date().toISOString(),
menu: normalizedMenu,
};
}
function isStaleOrIncomplete(existing) {
if (!existing) return true;
const count = existing.dishCount ?? (Array.isArray(existing.menu) ? existing.menu.length : 0);
if (count < MIN_COMPLETE_ITEMS) return true;
if (!existing.phone) return true;
if (!existing.lastUpdated) return true;
return Date.now() - new Date(existing.lastUpdated).getTime() > REFRESH_DAYS * 24 * 60 * 60 * 1000;
}
async function main() {
const existingMenus = await loadExistingMenus();
const menuMap = new Map(existingMenus.map((r) => [r.id, r]));
let queue = readJsonSafe(QUEUE_FILE, new Array());
const progress = readJsonSafe(PROGRESS_FILE, { areaIndex: 0 });
if (queue.length < BATCH_SIZE) {
const area = TEXAS_AREAS.at(progress.areaIndex % TEXAS_AREAS.length);
try {
const discovered = await discoverRestaurantsInArea(area);
for (const item of discovered) {
if (!item?.name) continue;
const cid = slugify(item.name + '-' + (item.city || 'tx'));
if (!queue.some((q) => q.id === cid) && isStaleOrIncomplete(menuMap.get(cid))) {
queue.push({ id: cid, ...item });
}
}
progress.areaIndex = (progress.areaIndex + 1) % TEXAS_AREAS.length;
writeJsonSafe(PROGRESS_FILE, progress);
} catch (err) {
console.error('Discovery failed:', err.message);
}
}
for (const existing of existingMenus) {
if (queue.length >= BATCH_SIZE * 2) break;
if (isStaleOrIncomplete(existing) && !queue.some((q) => q.id === existing.id)) {
queue.push(existing);
}
}
const batch = queue.slice(0, BATCH_SIZE);
const remainingQueue = queue.slice(BATCH_SIZE);
for (const candidate of batch) {
try {
console.log('Scouting factual menu pages: ' + candidate.name);
const fullRecord = await scoutFullRestaurantMenu(candidate);
menuMap.set(fullRecord.id, fullRecord);
console.log('Saved ' + fullRecord.name + ': ' + fullRecord.menu.length + ' total dishes');
} catch (err) {
console.error('Failed ' + candidate.name + ':', err.message);
}
}
const allRecords = Array.from(menuMap.values());
const completedRecords = allRecords.filter(
(r) => (r.dishCount ?? (Array.isArray(r.menu) ? r.menu.length : 0)) >= MIN_COMPLETE_ITEMS
);
const incompleteRecords = allRecords.filter(
(r) => (r.dishCount ?? (Array.isArray(r.menu) ? r.menu.length : 0)) < MIN_COMPLETE_ITEMS
);
for (const inc of incompleteRecords) {
if (!remainingQueue.some((q) => q.id === inc.id)) {
remainingQueue.unshift({
id: inc.id,
name: inc.name,
city: inc.city || '',
state: inc.state || 'TX',
zip: inc.zip || '',
address: inc.address || '',
phone: inc.phone || '',
cuisine: inc.cuisine || '',
});
}
}
saveMenusLightweight(completedRecords);
writeJsonSafe(QUEUE_FILE, remainingQueue);
}
main().catch((err) => {
console.error(err);
process.exit(1);
});
