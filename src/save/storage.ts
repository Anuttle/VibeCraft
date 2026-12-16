// localStorage can be unavailable (private browsing, managed devices), so every
// access is guarded and the game keeps working in memory without it.

// The test build (published under /unstable/) shares the site's address with
// the real game, so it keeps its saves and settings under its own prefix.
export const IS_TEST_BUILD = import.meta.env.VITE_CHANNEL === "unstable";
const PREFIX = IS_TEST_BUILD ? "printing-press-unstable." : "printing-press.";

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage full or blocked; progress stays in memory for this session.
  }
}

export function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    // ignore
  }
}
