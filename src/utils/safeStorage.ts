/** localStorage wrappers that never throw: SSR, private mode and blocked storage all fall back. */
function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readStorage(key: string): string | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export const STORAGE_KEYS = {
  lang: "hmd.lang",
  highContrast: "hmd.highContrast",
  reviewQueue: "hmd.reviewQueue.v1",
  newsletter: "hmd.newsletter",
} as const;
