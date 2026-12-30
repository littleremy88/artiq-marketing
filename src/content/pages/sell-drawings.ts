import inkLandscape from "@/assets/artwork-2.jpg";
import type { ContentPage } from "@/content/types";
import { ARTIST_SHARE_PERCENT, PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "landing",
  path: "/sell-drawings",
  label: "Sell drawings",
  blurb: "How and where to sell drawings in graphite, charcoal, ink and pastel.",
  title: "Sell Drawings Online: Where and How | Artiq",
  description: `Sell drawings online with Artiq. List graphite, charcoal, ink and pastel work in a feed collectors scroll, and keep ${ARTIST_SHARE_PERCENT}% of every sale.`,
  h1: "Sell drawings online",
  lede: "Drawings are often the first original a new collector buys. On Artiq you can sell your drawings at a fixed price or by auction, next to paintings and photography, in a feed built for discovery.",
  image: { src: inkLandscape, alt: "Ink-wash landscape of a mountain above misty forest" },
  highlights: [
    {
      title: "An easy first purchase",
      text: "Works on paper tend to be priced below paintings, which makes them a natural way for new collectors to start.",
    },
    {
      title: `Keep ${ARTIST_SHARE_PERCENT}%`,
      text: `Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales, and it covers payment processing.`,
    },
    {
      title: "Light to ship",
      text: "A drawing travels flat in a rigid mailer, so shipping stays cheap for you and for the buyer.",
    },
  ],
  sections: [
    {
      id: "where-to-sell-drawings",
      heading: "Where to sell drawings",
      blocks: [
        {
          type: "p",
          text: "The best place to sell drawings online is somewhere people come to look at original art, rather than a general shopping site where a charcoal study competes with phone cases. Beyond a marketplace like Artiq, drawings also do well at art fairs and markets, where a lower price point suits impulse buyers, and as commissions arranged directly with clients.",
        },
        {
          type: "p",
          text: "The guide to [where to sell art](/guides/where-to-sell-art) compares each option in more detail.",
        },
      ],
    },
    {
      id: "how-to-sell-drawings",
      heading: "How to sell drawings on Artiq",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Capture it cleanly",
              text: "Scan small drawings if you can. Photograph larger ones in flat, even light so the paper reads as its true color and pencil does not glare.",
            },
            {
              title: "List the details collectors ask about",
              text: "Give the medium (graphite, charcoal, ink, pastel, colored pencil), the paper and its size, and say whether the piece is fixed, matted or framed.",
            },
            {
              title: "Set a price and shipping",
              text: "Keep your prices consistent by size. The [pricing guide](/guides/how-to-price-art) explains how, and includes a calculator.",
            },
            {
              title: "Protect the surface when you ship",
              text: "Cover the drawing with glassine, sandwich it between rigid boards, and send it flat. Never let charcoal or pastel touch plastic or tape.",
            },
          ],
        },
      ],
    },
    {
      id: "originals-prints-commissions",
      heading: "Originals, prints and commissions",
      blocks: [
        {
          type: "p",
          text: "A drawing can earn more than once. Sell the original, then offer [prints](/sell-art-prints) of your strongest pieces at a lower price. Each listing on Artiq is labeled Original or Print, so there is no confusion about which is which.",
        },
        {
          type: "p",
          text: "Collectors can also message you in the app. If you take portrait or custom commissions, say so in your profile and agree the size, price and timing before you start.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What is the best place to sell drawings online?",
      a: "A marketplace where buyers are looking for original art. Artiq shows each drawing full-screen in a discovery feed, takes care of payment, and leaves pricing and shipping in your hands.",
    },
    {
      q: "How do I sell my drawings if I am a beginner?",
      a: "Pick your five best finished drawings, scan or photograph them carefully, price them modestly and consistently, and list them. Raise prices as pieces sell. The [beginner's guide to selling art online](/guides/how-to-sell-art-online) covers the details.",
    },
    {
      q: "How much should I charge for a drawing?",
      a: "Most artists price drawings below paintings of the same size. Work out a rate by size or by time and materials, then check it against what comparable artists charge. See [how to price art](/guides/how-to-price-art).",
    },
    {
      q: "What does Artiq charge?",
      a: `A ${PLATFORM_FEE_PERCENT}% commission on completed sales. The app is free to download.`,
    },
  ],
  related: ["/sell-art-online", "/sell-art-prints", "/guides/how-to-price-art"],
  updated: "2026-12-30",
};

export default page;
