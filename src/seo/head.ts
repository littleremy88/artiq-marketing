import { absoluteUrl } from "@/lib/site";

export type SeoProps = {
  /** Full <title>, including the brand where it fits. */
  title: string;
  description: string;
  /** Site path this page is canonical for, e.g. "/sell-art-online". */
  path: string;
  type?: "website" | "article";
  /** schema.org objects for this page. The sitewide Organization lives in index.html. */
  jsonLd?: object[];
};

type MetaTag = { key: "name" | "property"; id: string; content: string };

function metaTags(seo: SeoProps): MetaTag[] {
  return [
    { key: "name", id: "description", content: seo.description },
    { key: "property", id: "og:title", content: seo.title },
    { key: "property", id: "og:description", content: seo.description },
    { key: "property", id: "og:type", content: seo.type ?? "website" },
    { key: "property", id: "og:url", content: absoluteUrl(seo.path) },
    { key: "name", id: "twitter:title", content: seo.title },
    { key: "name", id: "twitter:description", content: seo.description },
  ];
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// "<" is escaped so a string inside the JSON can never close the script tag.
const serializeJsonLd = (data: object): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/** Per-page head tags as an HTML string, used when prerendering. */
export function renderSeoTags(seo: SeoProps): string {
  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    ...metaTags(seo).map(
      (tag) => `<meta ${tag.key}="${tag.id}" content="${escapeHtml(tag.content)}" />`
    ),
    `<link rel="canonical" href="${absoluteUrl(seo.path)}" />`,
    ...(seo.jsonLd ?? []).map(
      (data) =>
        `<script type="application/ld+json" data-seo>${serializeJsonLd(data)}</script>`
    ),
  ];
  return lines.join("\n    ");
}

/** Updates the same tags in the live document after a client-side navigation. */
export function applySeo(seo: SeoProps): void {
  document.title = seo.title;

  for (const tag of metaTags(seo)) {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${tag.key}="${tag.id}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(tag.key, tag.id);
      document.head.appendChild(el);
    }
    el.setAttribute("content", tag.content);
  }

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", absoluteUrl(seo.path));

  document.head
    .querySelectorAll("script[data-seo]")
    .forEach((script) => script.remove());
  for (const data of seo.jsonLd ?? []) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo", "");
    script.textContent = serializeJsonLd(data);
    document.head.appendChild(script);
  }
}
