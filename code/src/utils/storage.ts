const isClient = typeof window !== "undefined";

export function getItem<T>(key: string): T | null {
  if (!isClient) return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function setItem<T>(key: string, value: T): void {
  if (!isClient) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded – silently ignore for demo
  }
}

export function removeItem(key: string): void {
  if (!isClient) return;
  localStorage.removeItem(key);
}

export function clearAll(): void {
  if (!isClient) return;
  localStorage.clear();
}

export const STORAGE_KEYS = {
  POSTS: "postpilot_posts",
  PREFERENCES: "postpilot_preferences",
  RECENT_PROMPTS: "postpilot_recent_prompts",
} as const;
