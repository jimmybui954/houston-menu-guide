import { z } from "zod";

import { DAY_KEYS, DIETARY_TAGS, type RestaurantMenu } from "@/data/houstonMenus";

const text = z.string().trim().min(1);

/** Menu text may be a plain string (treated as English) or a per-language object. */
const localizedText = z.union([
  text.transform((value) => ({ en: value })),
  z.object({
    en: text,
    es: z.string().optional(),
    "zh-CN": z.string().optional(),
    vi: z.string().optional(),
    tl: z.string().optional(),
  }),
]);

const httpUrl = z.string().regex(/^https?:\/\/\S+$/i);
const dayHours = z
  .object({
    open: z.string().regex(/^\d{1,2}:\d{2}$/),
    close: z.string().regex(/^\d{1,2}:\d{2}$/),
  })
  .nullable();

const openingHours = z.object({
  mon: dayHours,
  tue: dayHours,
  wed: dayHours,
  thu: dayHours,
  fri: dayHours,
  sat: dayHours,
  sun: dayHours,
});

const menuItem = z.object({
  id: text,
  name: localizedText,
  description: localizedText,
  price: z.number().nonnegative().nullable(),
  dietaryTags: z.array(z.enum(DIETARY_TAGS)).default([]),
  imageUrl: httpUrl.nullable().default(null),
  imageAlt: localizedText.nullable().default(null),
});

const menuCategory = z.object({
  id: text,
  name: localizedText,
  items: z.array(menuItem).min(1),
});

export const restaurantSchema = z.object({
  id: text,
  name: text,
  city: text,
  state: text,
  neighborhood: text,
  zip: z.string().regex(/^\d{5}$/),
  address: text,
  phone: z.string().trim().default(""),
  openingHours: openingHours.nullable().default(null),
  lastVerified: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable()
    .default(null),
  sourceUrl: httpUrl.nullable().default(null),
  isPlaceholder: z.boolean().default(false),
  categories: z.array(menuCategory).min(1),
});

export type ImportErrorCode = "syntax" | "empty" | "field" | "city" | "duplicate";

export interface ImportError {
  code: ImportErrorCode;
  /** Where the problem is, e.g. "Restaurant 1: categories.0.items.2.price". Empty for syntax errors. */
  path: string;
}

export type ImportResult =
  | { ok: true; restaurants: RestaurantMenu[] }
  | { ok: false; errors: ImportError[] };

/**
 * Validates pasted JSON (one restaurant or a list) against the RestaurantMenu shape.
 * Only Houston, TX restaurants with ids not already in use are accepted.
 */
export function parseRestaurantJson(input: string, existingIds: readonly string[]): ImportResult {
  if (input.trim() === "") return { ok: false, errors: [{ code: "empty", path: "" }] };

  let raw: unknown;
  try {
    raw = JSON.parse(input);
  } catch {
    return { ok: false, errors: [{ code: "syntax", path: "" }] };
  }

  const entries: unknown[] = Array.isArray(raw) ? raw : [raw];
  if (entries.length === 0) return { ok: false, errors: [{ code: "empty", path: "" }] };

  const errors: ImportError[] = [];
  const restaurants: RestaurantMenu[] = [];
  const seenIds = new Set(existingIds);

  entries.forEach((entry, index) => {
    const label = `#${index + 1}`;
    const parsed = restaurantSchema.safeParse(entry);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path.map(String).join(".");
        errors.push({ code: "field", path: field === "" ? label : `${label} ${field}` });
      }
      return;
    }

    const restaurant: RestaurantMenu = parsed.data;
    const isHouston =
      restaurant.city.toLowerCase() === "houston" && restaurant.state.toUpperCase() === "TX";
    if (!isHouston) {
      errors.push({ code: "city", path: `${label} city/state` });
      return;
    }
    if (seenIds.has(restaurant.id)) {
      errors.push({ code: "duplicate", path: `${label} id "${restaurant.id}"` });
      return;
    }
    seenIds.add(restaurant.id);
    restaurants.push({ ...restaurant, city: "Houston", state: "TX" });
  });

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, restaurants };
}

/** Shown by the "Insert sample JSON" button; also documents the expected shape. */
export const SAMPLE_IMPORT_JSON = JSON.stringify(
  {
    id: "eado-sample-kitchen",
    name: "EaDo Sample Kitchen",
    city: "Houston",
    state: "TX",
    neighborhood: "EaDo",
    zip: "77003",
    address: "2100 Sample Polk St, Houston, TX 77003",
    phone: "(713) 555-0103",
    openingHours: Object.fromEntries(DAY_KEYS.map((day) => [day, { open: "11:00", close: "21:00" }])),
    lastVerified: "2026-12-01",
    sourceUrl: "https://example.com/menu",
    isPlaceholder: false,
    categories: [
      {
        id: "mains",
        name: { en: "Mains", es: "Platos fuertes" },
        items: [
          {
            id: "gulf-shrimp-rice",
            name: { en: "Gulf Shrimp Rice", es: "Arroz con camarón del Golfo" },
            description: "Seared Gulf shrimp over garlic rice.",
            price: 14.5,
            dietaryTags: ["gluten-free"],
          },
          {
            id: "seasonal-vegetable-plate",
            name: "Seasonal Vegetable Plate",
            description: "Roasted vegetables with herb sauce.",
            price: null,
            dietaryTags: ["vegetarian", "vegan"],
          },
        ],
      },
    ],
  },
  null,
  2,
);
