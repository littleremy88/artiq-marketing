export const SITE_URL = "https://artiqstore.com";
export const SITE_NAME = "Artiq";

/** Canonical absolute URL for a site path ("/" or "/guides/how-to-price-art"). */
export const absoluteUrl = (path: string): string =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
