import { contentPages } from "@/content";

type SitemapEntry = { path: string; lastModified?: string };

/** Every indexable page. Each one is prerendered to static HTML and listed in the sitemap. */
export const sitemapEntries: SitemapEntry[] = [
  { path: "/" },
  { path: "/how-it-works" },
  { path: "/download" },
  { path: "/guides" },
  ...contentPages.map((page) => ({ path: page.path, lastModified: page.updated })),
  { path: "/privacy" },
  { path: "/terms" },
];
