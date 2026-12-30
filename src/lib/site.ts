export const SITE_URL = "https://artiqstore.com";
export const SITE_NAME = "Artiq";

export const absoluteUrl = (path: string): string => {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};
