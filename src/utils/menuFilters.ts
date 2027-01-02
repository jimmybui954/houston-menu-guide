import type { DietaryTag, MenuItem, RestaurantMenu } from "@/data/houstonMenus";
import { DIETARY_TAGS } from "@/data/houstonMenus";
import type { Lang } from "@/data/translations";

export interface DirectoryFilters {
  /** Two-letter state code, or null for every state. */
  state: string | null;
  city: string | null;
  zip: string | null;
  /** A dish must carry every selected tag. */
  tags: DietaryTag[];
  /** Matches restaurant names and dish names or descriptions. */
  query: string;
}

export interface DirectoryResult {
  restaurant: RestaurantMenu;
  matchingItems: MenuItem[];
}

function normalize(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function getTextField(value: unknown, lang: Lang): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    const rec = value as Record<string, string>;
    return rec[lang] ?? rec.en ?? Object.values(rec)[0] ?? "";
  }
  return "";
}

export function parseTags(value: string | undefined): DietaryTag[] {
  if (!value) return new Array();
  const requested = value.split(",");
  return DIETARY_TAGS.filter((tag) => requested.includes(tag));
}

export function filterRestaurants(
  restaurants: RestaurantMenu[],
  filters: DirectoryFilters,
  lang: Lang,
): DirectoryResult[] {
  const query = normalize(filters.query);
  const results: DirectoryResult[] = new Array();
  const list = Array.isArray(restaurants) ? restaurants : new Array();

  for (const restaurant of list) {
    if (filters.state !== null && restaurant.state !== filters.state) continue;
    if (filters.city !== null && restaurant.city !== filters.city) continue;
    if (filters.zip !== null && restaurant.zip !== filters.zip) continue;
    const totalDishes =
      (restaurant as any).dishCount ??
      (Array.isArray((restaurant as any).menu) ? (restaurant as any).menu.length : 0);
    if (totalDishes < 15) continue;

    const nameMatches =
      query !== "" &&
      (normalize(restaurant.name).includes(query) ||
        normalize((restaurant as any).cuisine ?? "").includes(query) ||
        normalize(restaurant.neighborhood ?? "").includes(query));

    const safeCategories = Array.isArray(restaurant.categories)
      ? restaurant.categories
      : new Array();
    const rawItems: any[] =
      safeCategories.length > 0
        ? safeCategories.flatMap((category: any) =>
            Array.isArray(category?.items) ? category.items : new Array(),
          )
        : Array.isArray((restaurant as any).menu)
        ? (restaurant as any).menu
        : new Array();

    const matchingItems = rawItems.filter((item: any) => {
      const itemTags: string[] = Array.isArray(item?.dietaryTags)
        ? item.dietaryTags
        : Array.isArray(item?.dietary)
        ? item.dietary
        : new Array();

      if (!filters.tags.every((tag) => itemTags.includes(tag))) return false;
      if (query === "" || nameMatches) return true;

      const haystack = [
        getTextField(item?.name, "en"),
        getTextField(item?.description, "en"),
        getTextField(item?.name, lang),
        getTextField(item?.description, lang),
      ];
      return haystack.some((text) => normalize(text).includes(query));
    });

    const isLightweightRecord = rawItems.length === 0;
    const matchesWithoutDishFilter =
      filters.tags.length === 0 && (query === "" || nameMatches);

    if (matchingItems.length > 0 || (isLightweightRecord && matchesWithoutDishFilter)) {
      results.push({ restaurant, matchingItems });
    }
  }

  return results;
}
