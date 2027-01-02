import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const INBOX_DIR = path.resolve('menu-photos');
const PROCESSED_DIR = path.resolve('menu-photos/processed');
const MENU_FILE = path.resolve('src/data/houstonMenus.ts');
const PUBLIC_MENUS_DIR = path.resolve('public/menus');
const PUBLIC_SCANS_DIR = path.resolve('public/menu-scans');

const MODELS = ['gemini-3.5-flash', 'gemini-2.5-flash-lite'];

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+\$/g, '');
}

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.pdf') return 'application/pdf';
  return 'image/jpeg';
}

function cleanJsonResponse(rawText) {
  let cleaned = String(rawText || '').trim();
  if (cleaned.startsWith('```json')) cleaned = cleaned.slice(7);
  else if (cleaned.startsWith('```')) cleaned = cleaned.slice(3);
  if (cleaned.endsWith('```')) cleaned = cleaned.slice(0, -3);
  cleaned = cleaned.trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start !== -1 && end !== -1) cleaned = cleaned.slice(start, end + 1);
  return JSON.parse(cleaned);
}

async function extractMenuFromImage(filePath, fileNameHint) {
  const host = ['generativelanguage', 'googleapis', 'com'].join('.');
  const base64Data = fs.readFileSync(filePath).toString('base64');
  const mimeType = getMimeType(filePath);

  const prompt =
    'Transcribe EVERY SINGLE dish, drink, price, description, and restaurant detail from this menu image.\n' +
    'File name hint: "' + fileNameHint + '".\n' +
    'Return ONLY a single valid JSON object:\n' +
    '{\n' +
    '  "name": "Restaurant Name",\n' +
    '  "cuisine": "Cuisine Type",\n' +
    '  "neighborhood": "Neighborhood",\n' +
    '  "city": "Houston",\n' +
    '  "state": "TX",\n' +
    '  "zip": "77002",\n' +
    '  "address": "Full Street Address, City, TX ZIP",\n' +
    '  "phone": "(713) 555-0199",\n' +
    '  "hours": "Operating hours if shown",\n' +
    '  "menu": [\n' +
    '    {\n' +
    '      "name": "Exact Dish Name",\n' +
    '      "description": "Factual ingredients and preparation",\n' +
    '      "category": "Appetizers, Soups & Salads | Main Entrees & Grill | Noodles, Rice, Handhelds & Sides | Beverages & Desserts",\n' +
    '      "price": "$12.99",\n' +
    '      "dietary": ["Vegetarian", "Gluten-Free"]\n' +
    '    }\n' +
    '  ]\n' +
    '}\n' +
    'Rules:\n' +
    '1. Transcribe every single item visible on the menu—do not summarize.\n' +
    '2. Use factual ingredient descriptions only (no marketing prose).\n' +
    '3. Tag applicable diets from: Vegan, Vegetarian, Gluten-Free, Keto, Paleo, Dairy-Free, Halal.\n' +
    '4. Return valid JSON only.';

  let lastError = null;
  for (const model of MODELS) {
    const endpoint = 'https://' + host + '/v1beta/models/' + model + ':generateContent?key=' + API_KEY;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                { inlineData: { mimeType, data: base64Data } },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 65536,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (!res.ok) throw new Error('HTTP ' + res.status + ': ' + (await res.text()).slice(0, 200));
      const data = await res.json();
      const firstCandidate = Array.isArray(data?.candidates) ? data.candidates.at(0) : null;
      const parts = Array.isArray(firstCandidate?.content?.parts) ? firstCandidate.content.parts : new Array();
      const text = parts.map((p) => p.text || '').join('\n').trim();
      return cleanJsonResponse(text);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Failed to digitize image: ' + fileNameHint);
}

async function loadExistingMenus() {
  if (!fs.existsSync(MENU_FILE)) return new Array();
  try {
    const mod = await import(pathToFileURL(MENU_FILE).href + '?t=' + Date.now());
    if (Array.isArray(mod.houstonMenus)) return mod.houstonMenus;
  } catch {}
  return new Array();
}

async function main() {
  if (!fs.existsSync(INBOX_DIR)) {
    console.log('No menu-photos folder found. Nothing to digitize.');
    return;
  }

  const files = fs
    .readdirSync(INBOX_DIR)
    .filter((f) => /\.(jpe?g|png|webp|pdf)$/i.test(f));

  if (files.length === 0) {
    console.log('No new menu photos in menu-photos/.');
    return;
  }

  const existingMenus = await loadExistingMenus();
  const menuMap = new Map(existingMenus.map((r) => [r.id, r]));
  fs.mkdirSync(PUBLIC_MENUS_DIR, { recursive: true });
  fs.mkdirSync(PUBLIC_SCANS_DIR, { recursive: true });
  fs.mkdirSync(PROCESSED_DIR, { recursive: true });

  for (const file of files) {
    const fullPath = path.join(INBOX_DIR, file);
    const cleanHint = file.replace(/[-_]?page\d+/i, '').replace(/\.[^.]+$/, '');
    console.log('Digitizing menu photo: ' + file);

    try {
      const extracted = await extractMenuFromImage(fullPath, cleanHint);
      const id = slugify((extracted.name || cleanHint) + '-' + (extracted.city || 'houston'));
      const jsonPath = path.join(PUBLIC_MENUS_DIR, id + '.json');

      const scanFileName = id + '-' + file.replace(/[^a-zA-Z0-9._-]/g, '-');
      fs.copyFileSync(fullPath, path.join(PUBLIC_SCANS_DIR, scanFileName));
      const menuImageUrl = '/menu-scans/' + scanFileName;

      let existingDishes = new Array();
      if (fs.existsSync(jsonPath)) {
        try {
          const prev = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
          if (Array.isArray(prev.menu)) existingDishes = prev.menu;
        } catch {}
      }

      const dishMap = new Map(existingDishes.map((d) => [String(d.name).toLowerCase(), d]));
      const incoming = Array.isArray(extracted.menu) ? extracted.menu : new Array();
      for (const item of incoming) {
        const name = String(item?.name || '').trim();
        if (!name) continue;
        dishMap.set(name.toLowerCase(), {
          id: id + '-item-' + (dishMap.size + 1),
          name,
          description: String(item?.description || '').trim(),
          category: String(item?.category || 'Main Entrees & Grill').trim(),
          price:
            typeof item?.price === 'number'
              ? '$' + item.price.toFixed(2)
              : String(item?.price || 'Market Price').trim(),
          dietary: Array.isArray(item?.dietary)
            ? item.dietary.map((d) => String(d).trim()).filter(Boolean)
            : new Array(),
        });
      }

      const mergedMenu = Array.from(dishMap.values());
      fs.writeFileSync(
        jsonPath,
        JSON.stringify({ id, name: extracted.name || cleanHint, menuImageUrl, menu: mergedMenu }, null, 2) + '\n',
        'utf8'
      );

      const prevSummary = menuMap.get(id) || {};
      menuMap.set(id, {
        id,
        name: String(extracted.name || prevSummary.name || cleanHint).trim(),
        cuisine: String(extracted.cuisine || prevSummary.cuisine || 'Restaurant').trim(),
        neighborhood: String(extracted.neighborhood || prevSummary.neighborhood || 'Houston').trim(),
        city: String(extracted.city || prevSummary.city || 'Houston').trim(),
        state: String(extracted.state || prevSummary.state || 'TX').trim(),
        zip: String(extracted.zip || prevSummary.zip || '').trim(),
        address: String(extracted.address || prevSummary.address || '').trim(),
        phone: String(extracted.phone || prevSummary.phone || '').trim(),
        hours: String(extracted.hours || prevSummary.hours || '').trim(),
        dishCount: mergedMenu.length,
        lastUpdated: new Date().toISOString(),
        menu: new Array(),
      });

      fs.renameSync(fullPath, path.join(PROCESSED_DIR, file));
      console.log('Digitized ' + (extracted.name || cleanHint) + ': ' + mergedMenu.length + ' total dishes');
    } catch (err) {
      console.error('Failed to digitize ' + file + ':', err.message);
    }
  }

  const header =
    '// Auto-generated lightweight directory index\n' +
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
    JSON.stringify(Array.from(menuMap.values()), null, 2) +
    ';\n';
  fs.writeFileSync(MENU_FILE, header, 'utf8');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
