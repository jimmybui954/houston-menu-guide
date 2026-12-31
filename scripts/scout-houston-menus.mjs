import fs from "node:fs";

const API_KEY = process.env.GEMINI_API_KEY;
const MENU_FILE = "src/data/houstonMenus.ts";

// Edit this list anytime on GitHub to scout new Houston restaurants
const TARGET_RESTAURANTS = [
  "Mala Sichuan Bistro, 9348 Bellaire Blvd, Houston, TX 77036",
  "Pho Binh By Night, 12148 Bellaire Blvd, Houston, TX 77072",
  "Hugo's, 1600 Westheimer Rd, Houston, TX 77006"
];

const prompt = `
Find verified menu items, prices, opening hours, address, and phone number for these Houston, TX restaurants from their official websites or direct ordering pages:
${TARGET_RESTAURANTS.map((r, i) => `${i + 1}. ${r}`).join("\n")}

Return ONLY a valid raw JSON array (no markdown fences) matching this exact structure:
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
    "openingHours": { "Mon": "...", "Tue": "...", "Wed": "...", "Thu": "...", "Fri": "...", "Sat": "...", "Sun": "..." },
    "lastVerified": "${new Date().toISOString().slice(0, 10)}",
    "sourceUrl": "https://...",
    "isPlaceholder": false,
    "categories": [
      {
        "name": { "en": "Category Name" },
        "items": [
          {
            "id": "dish-slug",
            "name": { "en": "Dish Name" },
            "description": { "en": "Description or empty string" },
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

async function run() {
  if (!API_KEY) throw new Error("GEMINI_API_KEY secret is missing.");

  const res = await fetch(
    `https://googleapis.com{API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    }
  );

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error("Gemini API error: " + JSON.stringify(data));

  const newMenus = JSON.parse(rawText);
  const currentTs = fs.readFileSync(MENU_FILE, "utf8");

  // Matches your exported array (houstonSampleMenus, houstonMenus, etc.)
  const arrayRegex = /(export const \w*Menu\w*[^=]*=\s*)(\[[\s\S]*?\]);/i;
  const match = currentTs.match(arrayRegex);

  if (!match) {
    throw new Error(`Could not find exported menu array in ${MENU_FILE}. Check the variable name.`);
  }

  // Keep existing non-placeholder restaurants and add/update new ones
  const existing = JSON.parse(match[2]).filter(m => !m.isPlaceholder && !newMenus.some(n => n.id === m.id));
  const combined = [...existing, ...newMenus];

  const updatedTs = currentTs.replace(arrayRegex, `${match[1]}${JSON.stringify(combined, null, 2)};`);
  fs.writeFileSync(MENU_FILE, updatedTs);

  console.log(`Saved ${combined.length} total restaurants to ${MENU_FILE}.`);
}

run();
