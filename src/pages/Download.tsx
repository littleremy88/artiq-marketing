import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANDROID_LIVE, getAndroidStoreUrl, getIosStoreUrl } from "@/lib/appStore";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";
import Seo from "@/seo/Seo";

const audiences = [
  {
    title: "An art gallery app for collectors",
    body: "Scroll original paintings, photography, digital art and sculpture full-screen. Follow artists, save favorites, and buy in a few taps.",
  },
  {
    title: "An art selling app for artists",
    body: `Upload work, set your price and shipping, and get paid through Stripe. Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales.`,
  },
  {
    title: "An art auction app, too",
    body: "Artists can list a piece as an auction instead of at a fixed price, and collectors bid on it in the app.",
  },
];

const faqs = [
  {
    q: "Is Artiq free?",
    a: `Yes, the app is free to download. When a work sells, Artiq takes a ${PLATFORM_FEE_PERCENT}% commission on the completed sale.`,
  },
  {
    q: "What is the best app to sell art?",
    a: "The one where people are looking for work like yours. Among apps to sell art, Artiq is an art marketplace app built for original art and prints: paintings, drawings, photography and digital art, shown one piece at a time to collectors.",
  },
  {
    q: "Can I sell paintings in the app?",
    a: "Yes. If you are comparing apps to sell paintings, Artiq handles paintings as well as drawings, photography, digital art and prints, at a fixed price or by auction.",
  },
];

export default function Download() {
  const iosUrl = getIosStoreUrl();
  const androidUrl = getAndroidStoreUrl();

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "Artiq Gallery",
      operatingSystem: "iOS",
      applicationCategory: "ShoppingApplication",
      installUrl: iosUrl,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <div className="pt-24">
      <Seo
        title="Download Artiq — The App to Sell Art and Collect It"
        description="Get Artiq, the free art gallery app. Discover and collect original art, or use it as your app to sell art at a fixed price or by auction."
        path="/download"
        jsonLd={structuredData}
      />

      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(184,154,90,0.16), transparent 55%), #1C1C1A",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-5 py-20 text-center md:px-8 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl font-semibold tracking-wide text-ivory md:text-5xl">
              Get Artiq, the app to sell art and collect it
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ivory/60">
              The full gallery experience — feed, collecting, messaging, and
              selling — lives in the app.
            </p>

            <div className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <a
                href={iosUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-ivory px-8 py-4 text-sm font-semibold text-charcoal transition hover:bg-gold-soft"
              >
                Download on the App Store
              </a>
              {ANDROID_LIVE && androidUrl ? (
                <a
                  href={androidUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-ivory/25 px-8 py-4 text-sm font-semibold text-ivory transition hover:border-ivory/50"
                >
                  Get it on Google Play
                </a>
              ) : null}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-ivory/10 bg-charcoal-deep">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8 md:py-20">
          {audiences.map((item) => (
            <div key={item.title}>
              <h2 className="font-display text-2xl font-semibold text-ivory">{item.title}</h2>
              <p className="mt-3 leading-relaxed text-ivory/60">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ivory/10">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-ivory md:text-4xl">
            Questions about the app
          </h2>
          <div className="mt-6 divide-y divide-ivory/10 border-y border-ivory/10">
            {faqs.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="font-display text-xl font-semibold text-ivory">{item.q}</h3>
                <p className="mt-2 leading-relaxed text-ivory/70">{item.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 leading-relaxed text-ivory/60">
            Want the detail first? See{" "}
            <Link
              to="/how-it-works"
              className="text-gold underline decoration-gold/40 underline-offset-4 transition hover:decoration-gold"
            >
              how Artiq works
            </Link>{" "}
            or how to{" "}
            <Link
              to="/sell-art-online"
              className="text-gold underline decoration-gold/40 underline-offset-4 transition hover:decoration-gold"
            >
              sell art online
            </Link>{" "}
            with it.
          </p>
        </div>
      </section>
    </div>
  );
}
