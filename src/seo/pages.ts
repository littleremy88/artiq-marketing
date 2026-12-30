export type PageSeo = {
  path: string;
  title: string;
  description: string;
};

/**
 * Titles and descriptions for the current public pages.
 * Download copy is the override from the website-fixes brief.
 * Home and How it works follow the keyword-map titles already drafted for this site.
 */
export const pageSeo: PageSeo[] = [
  {
    path: "/",
    title: "Artiq — Online Art Marketplace for Original Art",
    description:
      "Artiq is an online art marketplace you scroll like a feed. Discover original art for sale from emerging artists, buy art online or bid, and follow artists.",
  },
  {
    path: "/how-it-works",
    title: "How Artiq Works: Buy and Sell Art in One App",
    description:
      "How Artiq works. Collectors discover and buy original art in a scrolling feed, and artists get a platform to sell art from home for an 8% commission.",
  },
  {
    path: "/download",
    title: "App to Sell Art on iPhone and iPad | Artiq",
    description:
      "Download Artiq, the app to sell art and reach collectors. Upload your work, set a price or run an auction. Free on the App Store.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Artiq",
    description: "How Artiq collects, uses and protects your personal information.",
  },
  {
    path: "/terms",
    title: "Terms of Service | Artiq",
    description:
      "The terms that govern buying and selling art on Artiq, including fees, payments and content guidelines.",
  },
];

export const notFoundSeo: PageSeo = {
  path: "/404",
  title: "Page not found | Artiq",
  description: "That address is not a page on Artiq. Go home, see how it works, or download the app.",
};

const byPath = new Map(pageSeo.map((page) => [page.path, page]));

export const getPageSeo = (pathname: string): PageSeo => {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return byPath.get(path) ?? notFoundSeo;
};
