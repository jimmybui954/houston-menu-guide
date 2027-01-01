import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const MENU_FILE = path.resolve('src/data/houstonMenus.ts');
const QUEUE_FILE = path.resolve('scripts/restaurant-queue.json');
const PROGRESS_FILE = path.resolve('scripts/texas-progress.json');

const BATCH_SIZE = 15;
const REFRESH_DAYS = 30;
const MIN_COMPLETE_ITEMS = 15;

const MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-3.5-flash',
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
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch (err) {
    console.warn('Could not parse ' + filePath + ', using fallback:', err.message);
  }
  return fallback;
}

function writeJsonSafe(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function cleanJsonResponse(rawText) {
  let cleaned = String(rawText || '').trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.slice(7);
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.slice(3);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.slice(0, -3);
  }
  cleaned = cleaned.trim();

  const firstBrace = cleaned.indexOf('{');
  const firstBracket = cleaned.indexOf('[');
  let start = -1;
  if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
    start = firstBrace;
  } else if (firstBracket !== -1) {
    start = firstBracket;
  }
  if (start > 0) {
    cleaned = cleaned.slice(start);
  }

  const lastBrace = cleaned.lastIndexOf('}');
  const lastBracket = cleaned.lastIndexOf(']');
  const end = Math.max(lastBrace, lastBracket);
  if (end !== -1 && end < cleaned.length - 1) {
    cleaned = cleaned.slice(0, end + 1);
  }

  return JSON.parse(cleaned);
}

async function callGeminiWithRetry(prompt, enableSearch = true) {
  const host = ['generativelanguage', 'googleapis', 'com'].join('.');
  let lastError = null;

  for (const model of MODELS) {
    const endpoint =
      'https://' +
      host +
      '/v1beta/models/' +
      model +
      ':generateContent?key=' +
      API_KEY;

    const searchModes = enableSearch ? [true, false] : [false];

    for (const useSearch of searchModes) {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const body = {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 65536,
            },
          };

          if (useSearch) {
            body.tools = [{ googleSearch: {} }];
          } else {
            body.generationConfig.responseMimeType = 'application/json';
          }

          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          });

          if (res.status === 429 || res.status === 503) {
            const waitMs = attempt * 4000;
            console.warn(
              'Model ' + model + ' returned ' + res.status + ', retrying in ' + waitMs + 'ms...'
            );
            await sleep(waitMs);
            continue;
          }

          if (!res.ok) {
            const errBody = await res.text();
            throw new Error('HTTP ' + res.status + ': ' + errBody.slice(0, 300));
          }

          const data = await res.json();
          const parts = data?.candidates?.[0]?.content?.parts || [];
          const text = parts.map((p) => p.text || '').join('\n').trim();
          if (!text) {
            throw new Error('Empty response text from ' + model);
          }

          return cleanJsonResponse(text);
        } catch (err) {
          lastError = err;
          console.warn(
            'Attempt ' + attempt + ' failed (' + model + ', search=' + useSearch + '): ' + err.message
          );
          await sleep(1500);
        }
      }
    }
  }

  throw lastError || new Error('All Gemini models failed.');
}

async function loadExistingMenus() {
  if (!fs.existsSync(MENU_FILE)) {
    return [];
  }
  try {
    const mod = await import(pathToFileURL(MENU_FILE).href + '?t=' + Date.now());
    if (Array.isArray(mod.houstonMenus)) return mod.houstonMenus;
    if (Array.isArray(mod.default)) return mod.default;
  } catch (err) {
    console.warn('Direct import failed, parsing TS array text:', err.message);
  }

  const raw = fs.readFileSync(MENU_FILE, 'utf8');
  const match = raw.match(/export const houstonMenus[^=]*=\s*(\[[\s\S]*\]);?\s*$/);
  if (match) {
    try {
      return JSON.parse(match[1]);
    } catch {
      return [];
    }
  }
  return [];
}

function saveMenusToTs(menus) {
  fs.mkdirSync(path.dirname(MENU_FILE), { recursive: true });
  const header =
    '// Auto-generated by scripts/scout-houston-menus.mjs\n' +
    '// Do not edit manually unless resetting data\n\n' +
    'export interface MenuItem {\n' +
    '  id: string;\n' +
    '  name: string;\n' +
    '  description: string;\n' +
    '  category: string;\n' +
    '  price: string;\n' +
    '  dietary: string[];\n' +
    '}\n\n' +
    'export interface RestaurantMenu {\n' +
    '  id: string;\n' +
    '  name: string;\n' +
    '  cuisine: string;\n' +
    '  neighborhood: string;\n' +
    '  city: string;\n' +
    '  state: string;\n' +
    '  zip: string;\n' +
    '  address: string;\n' +
    '  phone: string;\n' +
    '  hours: string;\n' +
    '  lastUpdated: string;\n' +
    '  menu: MenuItem[];\n' +
    '}\n\n';

  const body = 'export const houstonMenus: RestaurantMenu[] = ' + JSON.stringify(menus, null, 2) + ';\n';
  fs.writeFileSync(MENU_FILE, header + body, 'utf8');
}

async function discoverRestaurantsInArea(area) {
  const prompt =
    'Find 12 popular, real, currently open restaurants in ' +
    area +
    '.\n' +
    'Return ONLY a valid JSON array of objects with this exact structure:\n' +
    '[\n' +
    '  {\n' +
    '    "name": "Exact Restaurant Name",\n' +
    '    "city": "City Name",\n' +
    '    "state": "TX",\n' +
    '    "zip": "77036",\n' +
    '    "address": "1234 Main St, Houston, TX 77036",\n' +
    '    "phone": "(713) 555-0199",\n' +
    '    "cuisine": "Cuisine Type"\n' +
    '  }\n' +
    ']\n' +
    'Do not include markdown formatting or extra commentary. Only real restaurants.';

  const result = await callGeminiWithRetry(prompt, true);
  return Array.isArray(result) ? result : [];
}

async function scoutFullRestaurantMenu(candidate) {
  const locationLabel = [candidate.address, candidate.city, candidate.state, candidate.zip]
    .filter(Boolean)
    .join(', ');

  const prompt =
    'Look up the real public menu, full street address, city, state, ZIP code, phone number, and operating hours for the restaurant "' +
    candidate.name +
    '" located near ' +
    locationLabel +
    '.\n' +
    'Return ONLY a single valid JSON object with this exact schema:\n' +
    '{\n' +
    '  "name": "' +
    candidate.name.replace(/"/g, '\\"') +
    '",\n' +
    '  "cuisine": "Primary Cuisine",\n' +
    '  "neighborhood": "Neighborhood or District",\n' +
    '  "city": "City",\n' +
    '  "state": "TX",\n' +
    '  "zip": "77002",\n' +
    '  "address": "Full street address, City, TX ZIP",\n' +
    '  "phone": "(713) 555-0199",\n' +
    '  "hours": "Mon-Sun 11:00 AM - 10:00 PM",\n' +
    '  "menu": [\n' +
    '    {\n' +
    '      "name": "Exact Dish Name",\n' +
    '      "description": "Ingredients and preparation details",\n' +
    '      "category": "Appetizers | Entrees | Drinks | Desserts",\n' +
    '      "price": "$12.99",\n' +
    '      "dietary": ["Vegetarian", "Gluten-Free"]\n' +
    '    }\n' +
    '  ]\n' +
    '}\n' +
    'Rules:\n' +
    '1. Include at least 18 to 30 real dishes across Appetizers, Entrees, Drinks, and Desserts.\n' +
    '2. Always include the full address with street, city, TX, and 5-digit ZIP code in "address".\n' +
    '3. Include the restaurant phone number in (XXX) XXX-XXXX format in "phone".\n' +
    '4. For every menu item, include a "dietary" array listing all applicable tags from: Vegan, Vegetarian, Gluten-Free, Keto, Paleo, Dairy-Free, Halal (use [] if none apply).\n' +
    '5. Return valid JSON only with no markdown fences or extra text.';

  const data = await callGeminiWithRetry(prompt, true);
  if (!data || typeof data !== 'object' || !Array.isArray(data.menu)) {
throw new Error('Invalid restaurant payload returned for ' + candidate.name);
}
const id = slugify((data.name || candidate.name) + '-' + (data.city || candidate.city || 'tx'));
const normalizedMenu = data.menu.map((item, idx) => ({
id: id + '-item-' + (idx + 1),
name: String(item?.name || 'Dish ' + (idx + 1)).trim(),
description: String(item?.description || '').trim(),
category: String(item?.category || 'Entrees').trim(),
price:
typeof item?.price === 'number'
? '$' + item.price.toFixed(2)
: String(item?.price || 'Market Price').trim(),
dietary: Array.isArray(item?.dietary)
? item.dietary.map((d) => String(d).trim()).filter(Boolean)
: [],
}));
return {
id,
name: String(data.name || candidate.name).trim(),
cuisine: String(data.cuisine || candidate.cuisine || 'Restaurant').trim(),
neighborhood: String(data.neighborhood || data.city || candidate.city || 'Texas').trim(),
city: String(data.city || candidate.city || 'Houston').trim(),
state: String(data.state || candidate.state || 'TX').trim(),
zip: String(data.zip || candidate.zip || '').trim(),
address: String(data.address || candidate.address || '').trim(),
phone: String(data.phone || candidate.phone || '').trim(),
hours: String(data.hours || '').trim(),
lastUpdated: new Date().toISOString(),
menu: normalizedMenu,
};
}
function isStaleOrIncomplete(existing) {
if (!existing) return true;
if (!Array.isArray(existing.menu) || existing.menu.length < MIN_COMPLETE_ITEMS) return true;
if (!existing.phone) return true;
const hasDietary = existing.menu.some((m) => Array.isArray(m.dietary));
if (!hasDietary) return true;
if (!existing.lastUpdated) return true;
const ageMs = Date.now() - new Date(existing.lastUpdated).getTime();
return ageMs > REFRESH_DAYS * 24 * 60 * 60 * 1000;
}
async function main() {
const existingMenus = await loadExistingMenus();
const menuMap = new Map(existingMenus.map((r) => [r.id, r]));
let queue = readJsonSafe(QUEUE_FILE, []);
const progress = readJsonSafe(PROGRESS_FILE, { areaIndex: 0 });
// Refill queue from next Texas area if running low
if (queue.length < BATCH_SIZE) {
const area = TEXAS_AREAS[progress.areaIndex % TEXAS_AREAS.length];
console.log('Discovering restaurants in: ' + area);
try {
const discovered = await discoverRestaurantsInArea(area);
for (const item of discovered) {
if (!item?.name) continue;
const candidateId = slugify(item.name + '-' + (item.city || 'tx'));
const alreadyQueued = queue.some((q) => q.id === candidateId);
const existing = menuMap.get(candidateId);
if (!alreadyQueued && isStaleOrIncomplete(existing)) {
queue.push({
id: candidateId,
name: item.name,
city: item.city || '',
state: item.state || 'TX',
zip: item.zip || '',
address: item.address || '',
phone: item.phone || '',
cuisine: item.cuisine || '',
});
}
}
progress.areaIndex = (progress.areaIndex + 1) % TEXAS_AREAS.length;
writeJsonSafe(PROGRESS_FILE, progress);
} catch (err) {
console.error('Area discovery failed for ' + area + ':', err.message);
}
}
// Also queue any existing menus missing phone numbers, dietary tags, or older than 30 days
for (const existing of existingMenus) {
if (queue.length >= BATCH_SIZE * 2) break;
if (isStaleOrIncomplete(existing) && !queue.some((q) => q.id === existing.id)) {
queue.push({
id: existing.id,
name: existing.name,
city: existing.city || '',
state: existing.state || 'TX',
zip: existing.zip || '',
address: existing.address || '',
phone: existing.phone || '',
cuisine: existing.cuisine || '',
});
}
}
const batch = queue.slice(0, BATCH_SIZE);
const remainingQueue = queue.slice(BATCH_SIZE);
console.log('Scouting batch of ' + batch.length + ' restaurants...');
for (const candidate of batch) {
try {
console.log('Scouting: ' + candidate.name + ' (' + (candidate.city || 'TX') + ')');
const fullRecord = await scoutFullRestaurantMenu(candidate);
menuMap.set(fullRecord.id, fullRecord);
console.log(
'Saved ' +
fullRecord.name +
' with ' +
fullRecord.menu.length +
' items, phone: ' +
(fullRecord.phone || 'N/A')
);
await sleep(1500);
} catch (err) {
console.error('Failed to scout ' + candidate.name + ':', err.message);
}
}
const updatedMenus = Array.from(menuMap.values());
saveMenusToTs(updatedMenus);
writeJsonSafe(QUEUE_FILE, remainingQueue);
console.log('Done! Total restaurants in houstonMenus.ts: ' + updatedMenus.length);
}
main().catch((err) => {
console.error('Fatal error in scout-houston-menus.mjs:', err);
process.exit(1);
});
