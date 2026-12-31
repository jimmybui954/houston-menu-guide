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

export function parseTags(value: string | undefined): DietaryTag[] {
  if (!value) return [];
  const requested = value.split(",");
  return DIETARY_TAGS.filter((tag) => requested.includes(tag));
}

export function filterRestaurants(
  restaurants: RestaurantMenu[],
  filters: DirectoryFilters,
  lang: Lang,
): DirectoryResult[] {
  const query = normalize(filters.query);
  const results: DirectoryResult[] = [];

  for (const restaurant of restaurants) {
    if (filters.state !== null && restaurant.state !== filters.state) continue;
    if (filters.city !== null && restaurant.city !== filters.city) continue;
    if (filters.zip !== null && restaurant.zip !== filters.zip) continue;

    const nameMatches = query !== "" && normalize(restaurant.name).includes(query);
    const matchingItems = restaurant.categories
      .flatMap((category) => category.items)
      .filter((item) => {
        if (!filters.tags.every((tag) => item.dietaryTags.includes(tag))) return false;
        if (query === "" || nameMatches) return true;
        const haystack = [
          item.name.en,
          item.description.en,
          item.name[lang] ?? "",
          item.description[lang] ?? "",
        ];
        return haystack.some((text) => normalize(text).includes(query));
      });

    if (matchingItems.length > 0) results.push({ restaurant, matchingItems });
  }

  return results;
}
