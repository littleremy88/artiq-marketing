/**
 * Copy strings support two inline marks, rendered by RichText:
 * `[label](/path)` for links and `**text**` for emphasis.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; title?: string; text: string }
  | { type: "example"; label: string; text: string }
  | { type: "widget"; widget: "pricing-calculator" | "certificate-builder" };

export type Section = {
  /** Anchor id, used by the table of contents. */
  id: string;
  heading: string;
  blocks: Block[];
  /** Use the full page width instead of the reading column, for interactive tools. */
  wide?: boolean;
};

export type Faq = { q: string; a: string };

export type ContentPage = {
  /** Guides are informational articles; landing pages sell a way of using Artiq. */
  kind: "guide" | "landing";
  path: string;
  /** Short name for menus, cards and breadcrumbs. */
  label: string;
  /** Category shown on cards. Defaults to "Guide" or "Sell on Artiq" by kind. */
  tag?: string;
  /** One line shown on cards that link to this page. */
  blurb: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  image?: { src: string; alt: string };
  highlights?: { title: string; text: string }[];
  takeaways?: string[];
  sections: Section[];
  faq?: Faq[];
  /** Paths of other content pages to link to at the end. */
  related: string[];
  /** ISO date the copy was last reviewed. */
  updated: string;
};
