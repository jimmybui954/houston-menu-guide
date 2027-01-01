import type { LocalizedText } from "./translations";

export const DIETARY_TAGS = ["vegetarian", "vegan", "gluten-free", "halal"] as const;
export type DietaryTag = (typeof DIETARY_TAGS)[number];

export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type DayKey = (typeof DAY_KEYS)[number];

/** 24-hour "HH:MM" times. */
export interface DayHours {
  open: string;
  close: string;
}

/** `null` for a day means the restaurant is closed that day. */
export type OpeningHours = Record<DayKey, DayHours | null>;

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  /** US dollars; `null` renders as "Price not listed". */
  price: number | null;
  dietaryTags: DietaryTag[];
  imageUrl: string | null;
  imageAlt: LocalizedText | null;
}

export interface MenuCategory {
  id: string;
  name: LocalizedText;
  items: MenuItem[];
}

export interface RestaurantMenu {
  id: string;
  name: string;
  city: string;
  state: string;
  neighborhood: string;
  zip: string;
  address: string;
  phone: string;
  /** `null` when hours have not been provided. */
  openingHours: OpeningHours | null;
  /** ISO date (YYYY-MM-DD), or `null` when the menu has not been verified yet. */
  lastVerified: string | null;
  sourceUrl: string | null;
  isPlaceholder: boolean;
  categories: MenuCategory[];
}

export const houstonMenus: RestaurantMenu[] = [
];
