import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ArtBackground from "@/components/ArtBackground";
import FeedScrollPreview from "@/components/FeedScrollPreview";
import { getContentPage } from "@/content";
import type { ContentPage } from "@/content/types";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PageCardGrid } from "@/pages/ContentPage";
import Seo from "@/seo/Seo";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
];

const featuredGuides = [
  "/guides/how-to-sell-art-online",
  "/guides/how-to-price-art",
  "/guides/where-to-sell-art",
]
  .map(getContentPage)
  .filter((page): page is ContentPage => Boolean(page));

export default function Home() {
  return (
    <>
      <Seo
        title="Artiq — Online Art Marketplace for Original Art"
        description="Artiq is an online art marketplace you scroll like a feed. Discover original art for sale from emerging artists, buy art online or bid, and follow artists."
        path="/"
        jsonLd={structuredData}
      />

      {/* Hero — brand + one line + CTA over GTA-style art wall */}
      <section className="relative min-h-[100svh] overflow-hidden bg-charcoal">
        <ArtBackground opacity={72} />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="font-display text-5xl font-semibold tracking-wide text-ivory sm:text-6xl md:text-7xl">
              Artiq
            </p>
            <h1 className="mt-4 font-display text-2xl font-medium leading-snug text-ivory/90 sm:text-3xl">
              The online art marketplace you scroll like a gallery.
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ivory/65 sm:text-lg">
              Discover original art for sale, follow the artists behind it, and collect
              the pieces you love — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/download"
                className="rounded-xl bg-ivory px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-gold-soft"
              >
                Get the app
              </Link>
              <Link
                to="/how-it-works"
                className="rounded-xl border border-ivory/25 bg-charcoal/40 px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur transition hover:border-ivory/50"
              >
                How it works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* One job: what Artiq is */}
      <section className="relative overflow-hidden border-t border-ivory/10 bg-charcoal-deep">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 20% 0%, rgba(184,154,90,0.18), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="font-display text-3xl font-semibold tracking-wide text-ivory md:text-4xl">
              Art, discovered the way you scroll.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/60 md:text-lg">
              Artiq is an online art gallery built for the way people already browse —
              a vertical feed of original works, with artists you can follow and
              pieces you can collect.
            </p>
          </motion.div>
        </div>
      </section>

      {/* One job: emerging artist exposure */}
      <section className="border-t border-ivory/10 bg-charcoal">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="font-display text-3xl font-semibold tracking-wide text-ivory md:text-4xl">
              Built so overlooked artists get seen.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/60 md:text-lg">
              Emerging artists often struggle to get their work in front of people —
              galleries are hard to break into, and crowded marketplaces bury new
              voices. Artiq puts your art in a scrolling feed collectors already know
              how to use, so talent can find an audience without waiting for a gatekeeper.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/download"
                className="rounded-xl bg-ivory px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-gold-soft"
              >
                Get the app as an artist
              </Link>
              <Link
                to="/sell-art-online"
                className="rounded-xl border border-ivory/25 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:border-ivory/50"
              >
                Sell art online
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* One job: scrolling feed visual */}
      <section className="border-t border-ivory/10 bg-charcoal-deep">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-8 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl font-semibold tracking-wide text-ivory md:text-4xl">
              Scroll. Pause. Fall for a piece.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/60 md:text-lg">
              Discovery on Artiq is a full-screen vertical gallery — swipe through
              original works the same way you’d scroll a feed, without the noise of a
              typical online art store.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <FeedScrollPreview />
            <p className="mt-6 text-center text-sm text-ivory/45">
              The Artiq feed — art first, every swipe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* One job: buying direct from the artist */}
      <section className="border-t border-ivory/10 bg-charcoal">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="font-display text-3xl font-semibold tracking-wide text-ivory md:text-4xl">
              Buy original art online, straight from the artist.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/60 md:text-lg">
              Every piece is listed by the person who made it. Buy art online at a fixed
              price or bid in a live auction, message the artist with a question, and
              follow your order in the app. Each listing says Original or Print, and
              you see shipping before you pay.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ivory/60 md:text-lg">
              The feed is built to give emerging artists fair exposure, which makes it
              a good place to look for affordable original art by names you have not
              heard yet.
            </p>
          </motion.div>
        </div>
      </section>

      {/* One job: lower fees */}
      <section className="relative overflow-hidden border-t border-ivory/10 bg-charcoal-deep">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 85% 50%, rgba(184,154,90,0.14), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="font-display text-6xl font-semibold tracking-wide text-gold md:text-7xl">
              {PLATFORM_FEE_PERCENT}%
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-wide text-ivory md:text-4xl">
              Artists keep more of every sale.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/60 md:text-lg">
              Artiq takes an {PLATFORM_FEE_PERCENT}% platform fee — lower than typical
              marketplace and gallery cuts, which often run much higher. That means more
              of what collectors pay goes to the person who made the work.
            </p>
            <Link
              to="/sell-art-online"
              className="mt-8 inline-flex rounded-xl border border-ivory/25 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:border-ivory/50"
            >
              How selling on Artiq works
            </Link>
          </motion.div>
        </div>
      </section>

      {/* One job: send artists to the guides */}
      <section className="border-t border-ivory/10 bg-charcoal">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-wide text-ivory md:text-4xl">
                Guides for artists.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ivory/60 md:text-lg">
                Practical help with selling, pricing, shipping and marketing your work.
              </p>
            </div>
            <Link
              to="/guides"
              className="text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition hover:decoration-gold"
            >
              All guides
            </Link>
          </div>
          <div className="mt-10">
            <PageCardGrid pages={featuredGuides} />
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="border-t border-ivory/10 bg-charcoal-deep">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-8 md:py-20">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ivory md:text-3xl">
              Artiq is live
            </h2>
            <p className="mt-2 text-ivory/55">
              Download the gallery and start discovering, collecting, and selling.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/download"
              className="rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-gold-soft"
            >
              Download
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
    </>
  );
}
