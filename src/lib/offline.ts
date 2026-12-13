export const STEP_CACHE = "little-chef-steps";

export type SaveResult = "saved" | "partial" | "unsupported" | "failed";

export async function cacheUrls(urls: string[]): Promise<SaveResult> {
  if (typeof caches === "undefined") return "unsupported";
  const unique = [...new Set(urls.filter(Boolean))];
  if (unique.length === 0) return "saved";
  try {
    const cache = await caches.open(STEP_CACHE);
    const results = await Promise.all(
      unique.map(async (url) => {
        try {
          const response = await fetch(url);
          if (!response.ok) return false;
          await cache.put(url, response);
          return true;
        } catch {
          return false;
        }
      }),
    );
    const ok = results.filter(Boolean).length;
    if (ok === results.length) return "saved";
    if (ok > 0) return "partial";
    return "failed";
  } catch {
    return "failed";
  }
}
