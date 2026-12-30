import { absoluteUrl } from "@/lib/site";
import type { PageSeo } from "@/seo/pages";

const setMeta = (selector: string, attributes: Record<string, string>, content: string) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value);
    }
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const setCanonical = (href: string) => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

/** Keep the document head in sync after client-side navigation. */
export const applySeo = (page: PageSeo) => {
  const url = absoluteUrl(page.path);
  document.title = page.title;
  setMeta('meta[name="description"]', { name: "description" }, page.description);
  setCanonical(url);
  setMeta('meta[property="og:title"]', { property: "og:title" }, page.title);
  setMeta('meta[property="og:description"]', { property: "og:description" }, page.description);
  setMeta('meta[property="og:url"]', { property: "og:url" }, url);
  setMeta('meta[name="twitter:title"]', { name: "twitter:title" }, page.title);
  setMeta('meta[name="twitter:description"]', { name: "twitter:description" }, page.description);
};
