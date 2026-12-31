import { z } from "zod";

import type { RestaurantMenu } from "@/data/houstonMenus";

import { restaurantSchema } from "./menuImport";
import { STORAGE_KEYS, readStorage, writeStorage } from "./safeStorage";

export interface QueueEntry {
  restaurant: RestaurantMenu;
  /** ISO timestamp. */
  submittedAt: string;
  source: "form" | "json";
}

const queueSchema = z.array(
  z.object({
    restaurant: restaurantSchema,
    submittedAt: z.string(),
    source: z.enum(["form", "json"]),
  }),
);

/** Reads the "Needs Verification" queue; anything unreadable or malformed yields an empty queue. */
export function loadQueue(): QueueEntry[] {
  const stored = readStorage(STORAGE_KEYS.reviewQueue);
  if (stored === null) return [];
  try {
    const parsed = queueSchema.safeParse(JSON.parse(stored));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export function saveQueue(queue: QueueEntry[]): boolean {
  return writeStorage(STORAGE_KEYS.reviewQueue, JSON.stringify(queue));
}

export function slugify(value: string): string {
  const slug = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug === "" ? "item" : slug;
}
