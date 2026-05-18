const isClient = typeof window !== "undefined";

export function loadStorage(key, fallback) {
  if (!isClient) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn("Unable to load storage", error);
    return fallback;
  }
}

export function saveStorage(key, value) {
  if (!isClient) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Unable to save storage", error);
  }
}
