import { Link } from "react-router-dom";
import ContentBlocks from "@/components/ContentBlocks";
import RichText, { plainText } from "@/components/RichText";
import { getContentPage } from "@/content";
import type { Block, ContentPage as ContentPageData } from "@/content/types";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import Seo from "@/seo/Seo";

const WORDS_PER_MINUTE = 220;

function blockText(block: Block): string {
  switch (block.type) {
    case "p":
    case "h3":
    case "callout":
    case "example":
      return block.text;
    case "ul":
    case "ol":
      return block.items.join(" ");
    case "steps":
      return block.items.map((step) => `${step.title} ${step.text}`).join(" ");
    case "table":
      return block.rows.flat().join(" ");
    case "widget":
      return "";
  }
}

function readingMinutes(page: ContentPageData): number {
  const text = [
    page.lede,
    ...page.sections.flatMap((section) => [section.heading, ...section.blocks.map(blockText)]),
    ...(page.faq ?? []).flatMap((item) => [item.q, item.a]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE));
}

const formatUpdated = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });

function structuredData(page: ContentPageData): object[] {
  const crumbs = [
    { name: "Home", path: "/" },
    ...(page.kind === "guide" ? [{ name: "Guides", path: "/guides" }] : []),
    { name: page.label, path: page.path },
  ];

  const data: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    },
  ];

  if (page.kind === "guide") {
    const organization = { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` };
    data.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      datePublished: page.updated,
      dateModified: page.updated,
      mainEntityOfPage: absoluteUrl(page.path),
      image: `${SITE_URL}/og-image.jpg`,
      author: organization,
      publisher: organization,
    });
  }

  if (page.faq?.length) {
    data.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(item.a) },
      })),
    });
  }

  return data;
}

function Breadcrumbs({ page }: { page: ContentPageData }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ivory/45">
      <Link to="/" className="transition hover:text-ivory">
        Home
      </Link>
      {page.kind === "guide" && (
        <>
          <span className="mx-2">/</span>
          <Link to="/guides" className="transition hover:text-ivory">
            Guides
          </Link>
        </>
      )}
      <span className="mx-2">/</span>
      <span className="text-ivory/70">{page.label}</span>
    </nav>
  );
}

function PageCard({ page }: { page: ContentPageData }) {
  return (
    <Link
      to={page.path}
      className="group block h-full rounded-xl border border-ivory/10 bg-ivory/[0.03] p-5 transition hover:border-gold/50"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-gold/80">
        {page.tag ?? (page.kind === "guide" ? "Guide" : "Sell on Artiq")}
      </p>
      <p className="mt-2 font-display text-xl font-semibold text-ivory group-hover:text-gold-soft">
        {page.label}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ivory/55">{page.blurb}</p>
    </Link>
  );
}

export function PageCardGrid({ pages }: { pages: ContentPageData[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((page) => (
        <PageCard key={page.path} page={page} />
      ))}
    </div>
  );
}

export function AppCta({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="border-t border-ivory/10 bg-charcoal">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-8 md:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold text-ivory md:text-3xl">
            {heading}
          </h2>
          <p className="mt-2 leading-relaxed text-ivory/55">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/download"
            className="rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-gold-soft"
          >
            Get the app
          </Link>
          <Link
            to="/how-it-works"
            className="rounded-xl border border-ivory/25 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:border-ivory/50"
          >
            How it works
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ContentPage({ page }: { page: ContentPageData }) {
  const isGuide = page.kind === "guide";
  const related = page.related
    .map(getContentPage)
    .filter((item): item is ContentPageData => Boolean(item));

  return (
    <article className="pt-24">
      <Seo
        title={page.title}
        description={page.description}
        path={page.path}
        type={isGuide ? "article" : "website"}
        jsonLd={structuredData(page)}
      />

      <header className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 80% 10%, rgba(184,154,90,0.14), transparent 50%), linear-gradient(180deg, #121211 0%, #1C1C1A 100%)",
          }}
        />
        <div
          className={`relative mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-10 md:px-8 md:pb-20 md:pt-14 ${
            page.image ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center md:gap-16" : ""
          }`}
        >
          <div className="max-w-3xl">
            <Breadcrumbs page={page} />
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-wide text-ivory md:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ivory/65 md:text-xl">
              <RichText text={page.lede} />
            </p>
            {isGuide ? (
              <p className="mt-6 text-sm text-ivory/45">
                Updated {formatUpdated(page.updated)} · {readingMinutes(page)} min read
              </p>
            ) : (
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/download"
                  className="rounded-xl bg-ivory px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-gold-soft"
                >
                  Get the app
                </Link>
                <Link
                  to="/how-it-works"
                  className="rounded-xl border border-ivory/25 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:border-ivory/50"
                >
                  How it works
                </Link>
              </div>
            )}
          </div>
          {page.image && (
            <img
              src={page.image.src}
              alt={page.image.alt}
              width={608}
              height={1080}
              className="hidden aspect-[4/5] w-full max-w-sm justify-self-end object-cover shadow-2xl shadow-black/50 md:block"
            />
          )}
        </div>
      </header>

      {page.highlights && (
        <section className="border-t border-ivory/10 bg-charcoal-deep">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3 md:gap-10 md:px-8 md:py-16">
            {page.highlights.map((item) => (
              <div key={item.title}>
                <h2 className="font-display text-2xl font-semibold text-gold">{item.title}</h2>
                <p className="mt-2 leading-relaxed text-ivory/60">
                  <RichText text={item.text} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="border-t border-ivory/10">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
          {isGuide && (
            <div className="mb-14 grid max-w-3xl gap-6">
              {page.takeaways && (
                <aside className="rounded-xl border border-ivory/10 bg-charcoal-deep px-6 py-5">
                  <h2 className="font-display text-xl font-semibold text-ivory">In short</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ivory/70 marker:text-gold/70">
                    {page.takeaways.map((item) => (
                      <li key={item}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
              <nav aria-label="On this page" className="text-[15px]">
                <p className="text-xs uppercase tracking-[0.2em] text-ivory/45">On this page</p>
                <ol className="mt-3 list-none space-y-1.5 p-0">
                  {page.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-ivory/65 underline decoration-ivory/20 underline-offset-4 transition hover:text-ivory"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          )}

          <div className="space-y-14">
            {page.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-8 ${section.wide ? "" : "max-w-3xl"}`}
              >
                <h2 className="max-w-3xl font-display text-3xl font-semibold leading-snug text-ivory md:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-5">
                  <ContentBlocks blocks={section.blocks} />
                </div>
              </section>
            ))}

            {page.faq && (
              <section id="faq" className="max-w-3xl scroll-mt-8">
                <h2 className="font-display text-3xl font-semibold leading-snug text-ivory md:text-4xl">
                  Frequently asked questions
                </h2>
                <div className="mt-5 divide-y divide-ivory/10 border-y border-ivory/10">
                  {page.faq.map((item) => (
                    <div key={item.q} className="py-5">
                      <h3 className="font-display text-xl font-semibold text-ivory">{item.q}</h3>
                      <p className="mt-2 text-[17px] leading-relaxed text-ivory/75">
                        <RichText text={item.a} />
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <AppCta
        heading={isGuide ? "Put it into practice on Artiq" : "Start selling on Artiq"}
        text={`List your work in a feed collectors scroll, at a fixed price or by auction. The app is free to download and Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales.`}
      />

      {related.length > 0 && (
        <section className="border-t border-ivory/10 bg-charcoal-deep">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="font-display text-2xl font-semibold text-ivory md:text-3xl">
              Keep reading
            </h2>
            <div className="mt-6">
              <PageCardGrid pages={related} />
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
