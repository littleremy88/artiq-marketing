import geometricComposition from "@/assets/artwork-5.jpg";
import type { ContentPage } from "@/content/types";
import { ARTIST_SHARE_PERCENT, PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "landing",
  path: "/sell-digital-art",
  label: "Sell digital art",
  blurb: "Ways to sell digital art, from printed editions to commissions, and how to list it.",
  title: "Sell Digital Art Online: Where and How | Artiq",
  description: `Sell digital art online with Artiq. Show your work full-screen in a collector feed, sell editions at your price, and keep ${ARTIST_SHARE_PERCENT}% of every sale.`,
  h1: "Sell digital art online",
  lede: "Digital art belongs next to paintings and photography, and on Artiq that is exactly where it appears. Here is how to sell digital art to collectors, and where else it can earn.",
  image: { src: geometricComposition, alt: "Geometric composition of circles and lines in rust, green and cream" },
  highlights: [
    {
      title: "Part of the feed",
      text: "Artiq's discovery feed mixes digital art with paintings, photography and sculpture, all shown full-screen.",
    },
    {
      title: `Keep ${ARTIST_SHARE_PERCENT}%`,
      text: `Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales, and it covers payment processing.`,
    },
    {
      title: "Clear labels",
      text: "Every listing says Original or Print, so a collector always knows what they are buying.",
    },
  ],
  sections: [
    {
      id: "where-to-sell-digital-art",
      heading: "Where to sell digital art",
      blocks: [
        {
          type: "p",
          text: "Digital artists have more routes to income than almost anyone, because the same file can be sold in several forms. The main ones:",
        },
        {
          type: "table",
          head: ["Route", "What you sell", "Good to know"],
          rows: [
            [
              "Printed editions",
              "Signed prints of your work, open or limited",
              "Closest to how collectors buy other art. You control quality and scarcity.",
            ],
            [
              "Print-on-demand",
              "Your designs on prints and products a service makes to order",
              "Hands-off, but margins are thin and your work sits among millions of designs.",
            ],
            [
              "Digital downloads",
              "Files the buyer prints or uses themselves",
              "No shipping. Prices are low, so it depends on volume.",
            ],
            [
              "Commissions",
              "Custom pieces made to a brief",
              "Reliable income. Agree scope, usage rights and revisions up front.",
            ],
            [
              "Licensing",
              "The right to use a piece commercially",
              "Can pay well for the right image. Put the terms in writing.",
            ],
          ],
        },
        {
          type: "p",
          text: "Most digital artists combine two or three. Artiq suits work you want collectors to discover, buy and hang.",
        },
      ],
    },
    {
      id: "how-to-sell-digital-art",
      heading: "How to sell digital art on Artiq",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Choose finished, standalone pieces",
              text: "Lead with work that holds a wall on its own. A consistent series reads better in a feed than a mix of styles.",
            },
            {
              title: "Work at print resolution",
              text: "Create at the size you intend to print, at 300 pixels per inch, and keep your layered master files. Proof a print before you sell, because screens flatter color.",
            },
            {
              title: "Be exact about what the buyer receives",
              text: "State the print size, the paper, whether it is signed, and the edition size if it is limited. Label the listing accurately as an Original or a Print.",
            },
            {
              title: "Set a price and shipping",
              text: "Choose a fixed price or an auction and set shipping for the piece. See [sell art prints](/sell-art-prints) for how to produce and price an edition.",
            },
          ],
        },
        {
          type: "callout",
          title: "Scarcity is a choice",
          text: "A digital file can be copied forever, so collectors value a clear promise: an edition of 25, signed and numbered, with a [certificate of authenticity](/certificate-of-authenticity-template). Decide your edition size before the first sale and never exceed it.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I sell digital art online?",
      a: "Decide what form you are selling (prints, downloads, commissions or licenses), prepare high-resolution files, and list the work where your buyers are. For collectors, signed printed editions on an art marketplace are the most familiar format.",
    },
    {
      q: "Where is the best place to sell digital art?",
      a: "It depends on the format. Art marketplaces suit editions for collectors, print-on-demand sites suit designs on products, and your own site or direct messages suit commissions and licensing.",
    },
    {
      q: "Is digital art allowed on Artiq?",
      a: "Yes. Digital art is part of the Artiq feed alongside paintings, photography and sculpture.",
    },
    {
      q: "What does Artiq charge?",
      a: `A ${PLATFORM_FEE_PERCENT}% commission on completed sales. The app is free to download.`,
    },
  ],
  related: ["/sell-art-prints", "/sell-photography", "/guides/how-to-price-art"],
  updated: "2026-12-30",
};

export default page;
