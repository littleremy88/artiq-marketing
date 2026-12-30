import orchidPhotograph from "@/assets/artwork-4.jpg";
import type { ContentPage } from "@/content/types";
import { ARTIST_SHARE_PERCENT, PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "landing",
  path: "/sell-photography",
  label: "Sell photography",
  blurb: "Sell your photographs as art: signed prints and limited editions for collectors.",
  title: "Sell Photography Online as Fine Art Prints | Artiq",
  description: `Sell photography online with Artiq. List signed and limited-edition prints in a feed collectors scroll, and keep ${ARTIST_SHARE_PERCENT}% of every sale.`,
  h1: "Sell photography online, as art",
  lede: "Stock sites pay you for usage. Collectors pay for the print. On Artiq, photography sits in the same feed as paintings and sculpture, and sells the same way: as a piece someone wants to live with.",
  image: { src: orchidPhotograph, alt: "Photograph of white orchids against a black background" },
  highlights: [
    {
      title: "Prints, not licenses",
      text: "Sell your photographs as physical prints to people who will frame them, at a price you set.",
    },
    {
      title: `Keep ${ARTIST_SHARE_PERCENT}%`,
      text: `Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales, and it covers payment processing.`,
    },
    {
      title: "Seen full-screen",
      text: "Each photograph fills the screen in the feed, which is how an image made to be looked at should be shown.",
    },
  ],
  sections: [
    {
      id: "where-to-sell-photography",
      heading: "Where to sell photography",
      blocks: [
        {
          type: "p",
          text: "There are two different businesses hiding in the question of how to sell photos online, and the best place to sell photography depends on which one you mean.",
        },
        {
          type: "table",
          head: ["", "Selling prints as art", "Licensing stock photos"],
          rows: [
            ["What the buyer gets", "A physical print to hang", "The right to use an image file"],
            ["Who buys", "Collectors and people decorating a home", "Designers, publishers and marketers"],
            ["What sells", "A distinctive eye and a coherent body of work", "Useful, searchable subjects in volume"],
            ["Where to sell", "Art marketplaces like Artiq, galleries, fairs", "Stock photography agencies"],
          ],
        },
        {
          type: "p",
          text: "Artiq is for the first kind. If you want to license images for commercial use, a stock agency is the right tool. Many photographers do both with different parts of their archive.",
        },
      ],
    },
    {
      id: "how-to-sell-photography",
      heading: "How to sell photography on Artiq",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Choose a series, not a camera roll",
              text: "Pick 5 to 10 images that belong together. Collectors follow photographers with a recognizable point of view.",
            },
            {
              title: "Decide on editions",
              text: "An open edition can be printed forever. A limited edition has a fixed number of prints, each signed and numbered, and usually sells for more. Whichever you choose, state it clearly and keep to it.",
            },
            {
              title: "Print it properly",
              text: "Use a lab or printer that works with pigment inks on archival paper, and order a proof before you sell. Say what the paper is and give the exact print size.",
            },
            {
              title: "List, price and ship",
              text: "Upload the image, set a fixed price or an auction, and set shipping for that print. Unframed prints travel best flat between boards or rolled in a sturdy tube.",
            },
          ],
        },
      ],
    },
    {
      id: "pricing-photography",
      heading: "Pricing photographic prints",
      blocks: [
        {
          type: "p",
          text: "Start from what the print costs you to produce and pack, then price for the size and the scarcity. A small open-edition print should cost less than a large one from an edition of ten. Keep a simple record of every edition so you never oversell it, and include a [certificate of authenticity](/certificate-of-authenticity-template) with limited-edition prints.",
        },
        {
          type: "p",
          text: "The broader principles in [how to price art](/guides/how-to-price-art) and [sell art prints](/sell-art-prints) apply to photography too.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I sell my photography online?",
      a: "Choose a cohesive set of images, have them printed on archival paper, decide whether each is an open or limited edition, and list them on a marketplace where people buy art. On Artiq you set the price and the shipping for each print.",
    },
    {
      q: "What is the best place to sell photography?",
      a: "For prints sold as art, an art marketplace, a gallery or an art fair. For licensing images to businesses, a stock photography agency. They serve different buyers, so it is worth deciding which you are before you start.",
    },
    {
      q: "Can I sell photos on Artiq as digital downloads or stock?",
      a: "Artiq is built for photography sold as art to collectors, not for stock licensing. If commercial licensing is your goal, use a stock agency for that work.",
    },
    {
      q: "What does Artiq charge?",
      a: `A ${PLATFORM_FEE_PERCENT}% commission on completed sales. The app is free to download.`,
    },
  ],
  related: ["/sell-art-prints", "/certificate-of-authenticity-template", "/sell-art-online"],
  updated: "2026-12-30",
};

export default page;
