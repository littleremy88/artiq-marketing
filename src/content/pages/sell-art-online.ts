import abstractPainting from "@/assets/artwork-1.jpg";
import type { ContentPage } from "@/content/types";
import {
  ARTIST_SHARE_PERCENT,
  PLATFORM_FEE_PERCENT,
  formatUsd,
  platformFeeOn,
} from "@/lib/fees";

const feeRow = (price: number): string[] => [
  formatUsd(price),
  formatUsd(platformFeeOn(price)),
  formatUsd(price - platformFeeOn(price)),
];

const page: ContentPage = {
  kind: "landing",
  path: "/sell-art-online",
  label: "Sell art online",
  blurb: `List originals and prints in a feed collectors scroll, and keep ${ARTIST_SHARE_PERCENT}% of every sale.`,
  title: `Sell Art Online — Keep ${ARTIST_SHARE_PERCENT}% of Every Sale | Artiq`,
  description: `Sell your art online with Artiq. Upload originals or prints, set a price or run an auction, and keep ${ARTIST_SHARE_PERCENT}% of every sale. Free to download.`,
  h1: "Sell art online to collectors who are already scrolling",
  lede: "Artiq is an art marketplace built around a full-screen feed. Upload your work, set a price or run an auction, and sell your art online to people who discover it one swipe at a time.",
  image: { src: abstractPainting, alt: "Abstract palette-knife painting in orange and deep blue" },
  highlights: [
    {
      title: `${PLATFORM_FEE_PERCENT}% commission`,
      text: `Artiq takes ${PLATFORM_FEE_PERCENT}% of completed sales, and that covers payment processing. Sell a ${formatUsd(500)} piece and ${formatUsd(500 - platformFeeOn(500))} of it is yours.`,
    },
    {
      title: "Discovery first",
      text: "Your work fills the screen in a feed built to give emerging artists fair exposure, instead of sitting on page nine of a search result.",
    },
    {
      title: "Your price, or an auction",
      text: "Sell at a fixed price or let collectors bid. You set the shipping cost on each work, and buyers see it before they pay.",
    },
  ],
  sections: [
    {
      id: "how-to-sell",
      heading: "How to sell your art online with Artiq",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Get the app",
              text: "[Download Artiq](/download) for free and create your artist profile. You need to be 18 or older to sell.",
            },
            {
              title: "Upload your work",
              text: "Add photos, a title, the medium and the size, and mark the listing as an Original or a Print so collectors know exactly what they are buying.",
            },
            {
              title: "Set a price and shipping",
              text: "Choose a fixed price or [run an auction](/auction-your-art), then set what shipping costs for that piece.",
            },
            {
              title: "Ship it and get paid",
              text: "When a piece sells, pack it and send it with tracking. Payouts run through Stripe and arrive within 3–5 business days after the sale is confirmed.",
            },
          ],
        },
      ],
    },
    {
      id: "what-you-can-sell",
      heading: "What you can sell",
      blocks: [
        {
          type: "p",
          text: "The Artiq feed mixes paintings, drawings, photography, digital art, sculpture and more. If you made it, you can sell artwork online here, whether it is a one-of-a-kind original or an edition.",
        },
        {
          type: "ul",
          items: [
            "[Sell paintings](/sell-paintings) in oil, acrylic, watercolor or mixed media.",
            "[Sell drawings](/sell-drawings) in graphite, charcoal, ink or pastel.",
            "[Sell photography](/sell-photography) as signed or limited-edition prints.",
            "[Sell digital art](/sell-digital-art) to collectors who want it on their wall.",
            "[Sell art prints](/sell-art-prints) alongside your originals.",
          ],
        },
        {
          type: "p",
          text: "Every listing says Original or Print, and collectors can filter by it, so an affordable edition and a large original can sit in the same profile without confusing anyone.",
        },
      ],
    },
    {
      id: "what-it-costs",
      heading: "What it costs to sell your art online",
      blocks: [
        {
          type: "p",
          text: `Sites that say you can sell art online free still earn their money somewhere. Selling online usually costs you in some mix of four ways: a fee to list, a commission when you sell, a payment processing fee, and sometimes a monthly subscription. On Artiq there is one number to remember. The commission is ${PLATFORM_FEE_PERCENT}% of completed sales, and it covers payment processing.`,
        },
        {
          type: "table",
          head: ["Sale price", `Artiq commission (${PLATFORM_FEE_PERCENT}%)`, "You keep"],
          rows: [feeRow(100), feeRow(500), feeRow(2000)],
        },
        {
          type: "p",
          text: "Shipping is priced separately on each work. Not sure what to charge for the piece itself? Start with the [guide to pricing art](/guides/how-to-price-art).",
        },
      ],
    },
    {
      id: "better-listings",
      heading: "Four things that sell a piece",
      blocks: [
        {
          type: "ul",
          items: [
            "**A true photo.** Shoot in soft daylight, square to the work, and add a detail shot and one that shows scale.",
            "**A confident price.** Use one formula across your work so prices make sense next to each other. The [pricing guide](/guides/how-to-price-art) has a calculator.",
            "**A plan for shipping.** Know how you will pack the piece before you list it. See [how to ship art](/guides/how-to-ship-art).",
            "**A reason to follow you.** Share what you are working on and point people to your profile. The [marketing guide](/guides/how-to-market-your-art) covers where to start.",
          ],
        },
        {
          type: "p",
          text: "That is most of what it takes to sell your artwork. New to all of this? The step-by-step [guide to selling art online](/guides/how-to-sell-art-online) walks through it from the first photo to the first sale.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Where can I sell my art online for free?",
      a: `Almost nowhere lets you sell art for free from start to finish. A platform either charges you to list, takes a cut when you sell, or charges a subscription, and payment processing usually comes on top. Artiq is free to download, and its fee is a ${PLATFORM_FEE_PERCENT}% commission on completed sales that already covers payment processing.`,
    },
    {
      q: "How do I sell my artwork on Artiq?",
      a: "Download the app, create an artist profile, and upload your first piece with photos, a price or an auction, and a shipping cost. When it sells, ship it with tracking and your earnings are paid out through Stripe.",
    },
    {
      q: "I want to sell my art but I have no following. Will anyone see it?",
      a: "That is the problem Artiq was built for. Work appears in a discovery feed designed to give emerging artists fair exposure, so collectors can find you before they know your name. Sharing your listings still helps, and the [marketing guide](/guides/how-to-market-your-art) shows how.",
    },
    {
      q: "Can I sell art for money if I am just starting out?",
      a: "Yes. You do not need a degree, a gallery or a sales history. You need to be 18 or older, with finished work, clear photos and a price. The [beginner's guide](/guides/how-to-sell-art-online) covers the rest.",
    },
    {
      q: "Can I sell original art and prints?",
      a: "Yes. Artists use Artiq to sell original art online, to sell fine art online as prints, or both. Each listing is labeled Original or Print, and collectors can filter the feed and search by that label.",
    },
    {
      q: "When do I get paid?",
      a: "Payments are processed by Stripe. Earnings are paid out within 3–5 business days after a sale is confirmed.",
    },
    {
      q: "Who handles shipping?",
      a: "You do. You set the shipping cost on each work, pack it, and send it with tracking. Collectors see the shipping cost before they buy and can follow the order in the app.",
    },
    {
      q: "Do I keep the rights to my artwork?",
      a: "Yes. You keep full copyright. A buyer owns the physical piece, not the right to reproduce it, unless you agree otherwise.",
    },
  ],
  related: ["/guides/how-to-sell-art-online", "/guides/how-to-price-art", "/sell-paintings"],
  updated: "2026-12-30",
};

export default page;
