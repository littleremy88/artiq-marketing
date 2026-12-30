import { artistPages, guidePages, sellPages } from "@/content";
import { absoluteUrl } from "@/lib/site";
import { AppCta, PageCardGrid } from "@/pages/ContentPage";
import Seo from "@/seo/Seo";

const TITLE = "Guides for Artists: Sell, Price and Market Your Art | Artiq";
const DESCRIPTION =
  "Practical guides for artists from Artiq: how to sell art online, where to sell it, how to price, ship and market your work, and free tools to help.";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides") },
    ],
  },
];

const sections = [
  {
    heading: "Guides",
    intro: "Start with selling online, then pick whatever you are stuck on.",
    pages: guidePages,
  },
  {
    heading: "Sell on Artiq",
    intro: "How to list each kind of work, and what to know before you do.",
    pages: sellPages,
  },
  {
    heading: "For artists",
    intro: "A standing invitation and a free tool.",
    pages: artistPages,
  },
];

export default function Guides() {
  return (
    <div className="pt-24">
      <Seo title={TITLE} description={DESCRIPTION} path="/guides" jsonLd={structuredData} />

      <header className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 80% 10%, rgba(184,154,90,0.14), transparent 50%), linear-gradient(180deg, #121211 0%, #1C1C1A 100%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight tracking-wide text-ivory md:text-5xl">
            Guides for artists
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/65 md:text-xl">
            Plain, practical help with the business side of making art: where to sell it, what
            to charge, how to ship it, and how to get it seen.
          </p>
        </div>
      </header>

      {sections.map((section) => (
        <section key={section.heading} className="border-t border-ivory/10 bg-charcoal-deep">
          <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
            <h2 className="font-display text-3xl font-semibold text-ivory md:text-4xl">
              {section.heading}
            </h2>
            <p className="mt-3 text-ivory/55">{section.intro}</p>
            <div className="mt-8">
              <PageCardGrid pages={section.pages} />
            </div>
          </div>
        </section>
      ))}

      <AppCta
        heading="Ready to show your work?"
        text="Artiq puts original art in a full-screen feed built for discovery. Download the app, create your artist profile and list your first piece."
      />
    </div>
  );
}
