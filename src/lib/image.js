const UNSPLASH_HOST = "images.unsplash.com";

export function sizedImage(url, width) {
  if (typeof url !== "string" || !url.includes(UNSPLASH_HOST)) return url;

  try {
    const parsed = new URL(url);
    if (parsed.hostname !== UNSPLASH_HOST) return url;
    parsed.searchParams.set("auto", "format");
    parsed.searchParams.set("fit", "crop");
    parsed.searchParams.set("w", String(width));
    parsed.searchParams.set("q", "70");
    return parsed.toString();
  } catch {
    return url;
  }
}
