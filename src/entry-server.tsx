import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "@/App";
import { applySeoToHtml } from "@/seo/renderHead";
import { getPageSeo, notFoundSeo, pageSeo } from "@/seo/pages";

export { notFoundSeo, pageSeo };

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>
  );
}

export function renderPage(path: string, template: string): string {
  const appHtml = render(path);
  const withBody = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );
  return applySeoToHtml(withBody, getPageSeo(path));
}
