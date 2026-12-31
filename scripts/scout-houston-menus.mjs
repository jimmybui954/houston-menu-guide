import fs from "node:fs";

const API_KEY = process.env.GEMINI_API_KEY;
const MENU_FILE = "src/data/houstonMenus.ts";
const QUEUE_FILE = "scripts/restaurant-queue.json";
const BATCH_SIZE = 3;

async function run() {
  if (!API_KEY) throw new Error("GEMINI_API_KEY secret is missing.");

  const currentTs = fs.readFileSync(MENU_FILE, "utf8");
  const arrayRegex = /(export const \w*Menu\w*[^=]*=\s*)(\[[\s\S]*?\]);/i;
  const match = currentTs.match(arrayRegex);
  if (!match) throw new Error(`Could not find exported menu array in ${MENU_FILE}.`);

  // Provide Lovable's helper functions so existing entries evaluate cleanly
  const hours = (open, close, closed = false) => ({ open, close, closed });
  const L = (en, es = en, zh = en, vi = en, tl = en) => ({
    en,
    es,
    "zh-CN": zh,
    vi,
    tl
  });

  const parsedExisting = new Function("hours", "L", `return ${match[2]};`)(hours, L);
  const existing = parsedExisting.filter(m => !m.isPlaceholder);
  const existingNames = existing.map(m => m.name.toLowerCase());

  const queue = JSON.parse(fs.readFileSync(QUEUE_FILE, "utf8"));
  const nextBatch = queue
    .filter(entry => {
      const restaurantName = entry.split(",")[0].trim().toLowerCase();
      return !existingNames.some(saved => saved.includes(restaurantName) || restaurantName.includes(saved));
    })
    .slice(0, BATCH_SIZE);

  if (nextBatch.length === 0) {
    console.log("All restaurants in scripts/restaurant-queue.json have already been scouted!");
    return;
  }

  const prompt = `
Find verified menu items, prices, opening hours, address, and phone number for these Houston, TX restaurants from their official websites or direct ordering pages:
${nextBatch.map((r, i) => `${i + 1}. ${r}`).join("\n")}

Return ONLY a valid raw JSON array (no markdown fences) matching this exact structure (translate category names, dish names, and descriptions into English, Spanish, Simplified Chinese, Vietnamese, and Tagalog):
[
  {
    "id": "restaurant-slug",
    "name": "Restaurant Name",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Neighborhood",
    "zip": "77006",
    "address": "Full Address",
    "phone": "(713) 000-0000",
    "openingHours": {
      "mon": { "open": "11:00", "close": "21:30", "closed": false },
      "tue": { "open": "11:00", "close": "21:30", "closed": false },
      "wed": { "open": "11:00", "close": "21:30", "closed": false },
      "thu": { "open": "11:00", "close": "21:30", "closed": false },
      "fri": { "open": "11:00", "close": "22:00", "closed": false },
      "sat": { "open": "11:00", "close": "22:00", "closed": false },
      "sun": { "open": "11:00", "close": "21:00", "closed": false }
    },
    "lastVerified": "${new Date().toISOString().slice(0, 10)}",
    "sourceUrl": "https://...",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "category-slug",
        "name": { "en": "Category", "es": "Categoría", "zh-CN": "分类", "vi": "Danh mục", "tl": "Kategorya" },
        "items": [
          {
            "id": "dish-slug",
            "name": { "en": "Dish Name", "es": "...", "zh-CN": "...", "vi": "...", "tl": "..." },
            "description": { "en": "Description or empty string", "es": "...", "zh-CN": "...", "vi": "...", "tl": "..." },
            "price": 14.50,
            "dietaryTags": []
          }
        ]
      }
    ]
  }
]
Rules: Never guess or invent prices, descriptions, or hours. Use null for missing prices and "" for missing descriptions.
`;

  const host = "https://googleapis.com";
  const endpoint = `https://${host}/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" }
    })
  });

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error("Gemini API error: " + JSON.stringify(data));

  const newMenus = JSON.parse(rawText);
  const combined = [...existing, ...newMenus];

  const updatedTs = currentTs.replace(arrayRegex, `${match[1]}${JSON.stringify(combined, null, 2)};`);
  fs.writeFileSync(MENU_FILE, updatedTs);

  console.log(`Added ${newMenus.length} new restaurants. Total saved: ${combined.length}.`);
}

run();
