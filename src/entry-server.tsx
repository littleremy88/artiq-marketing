import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "@/App";
import { absoluteUrl } from "@/lib/site";
import { sitemapEntries } from "@/routes";
import { SeoCollectorContext } from "@/seo/Seo";
import { renderSeoTags, type SeoProps } from "@/seo/head";

export { sitemapEntries, absoluteUrl };

/** Renders one route to HTML for the build-time prerender. */
export function render(path: string): { html: string; head: string } {
  const collector: { current: SeoProps | null } = { current: null };

  const html = renderToString(
    <StrictMode>
      <SeoCollectorContext.Provider value={collector}>
        <StaticRouter location={path}>
          <AppRoutes />
        </StaticRouter>
      </SeoCollectorContext.Provider>
    </StrictMode>
  );

  if (!collector.current) {
    throw new Error(`No <Seo> rendered for ${path}. Every prerendered page needs one.`);
  }
  if (collector.current.path !== path) {
    throw new Error(
      `${path} rendered the head tags of ${collector.current.path}. Check its route and <Seo path>.`
    );
  }

  return { html, head: renderSeoTags(collector.current) };
}
