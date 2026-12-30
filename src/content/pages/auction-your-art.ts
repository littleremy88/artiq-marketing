import abstractPainting from "@/assets/artwork-3.jpg";
import type { ContentPage } from "@/content/types";
import { ARTIST_SHARE_PERCENT, PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "landing",
  path: "/auction-your-art",
  label: "Auction your art",
  blurb: "When an auction beats a fixed price, and how to auction your art online.",
  title: "Auction My Art Online: How Art Auctions Work | Artiq",
  description: `Want to auction your art online? On Artiq, artists can list work as an auction and collectors bid in the app. See how it works and when to use it. Keep ${ARTIST_SHARE_PERCENT}%.`,
  h1: "Auction your art online",
  lede: "You do not need an auction house to let the market set your price. On Artiq you can list a piece as an auction instead of at a fixed price, and collectors bid on it in the same app where they discover everything else.",
  image: { src: abstractPainting, alt: "Abstract painting in pink, coral and gold leaf" },
  highlights: [
    {
      title: "Bidding in the app",
      text: "Artiq is an online art auction and a fixed-price marketplace in one. Collectors can buy a work outright or bid, all in the app.",
    },
    {
      title: `Keep ${ARTIST_SHARE_PERCENT}%`,
      text: `Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales, the same whether a piece sells at a fixed price or at auction.`,
    },
    {
      title: "Your choice, per piece",
      text: "Auction one work and sell the next at a fixed price. You decide listing by listing.",
    },
  ],
  sections: [
    {
      id: "auction-or-fixed-price",
      heading: "Auction or fixed price?",
      blocks: [
        {
          type: "table",
          head: ["", "Fixed price", "Auction"],
          rows: [
            ["Who sets the price", "You do", "The bidders do, above where you start"],
            ["Best when", "You have a sales history and consistent pricing", "Demand is hard to predict, or more than one person wants the piece"],
            ["Upside", "You know what you will earn", "Competition can carry the price past what you would have asked"],
            ["Risk", "The piece may wait for the right buyer", "It may close lower than you hoped"],
          ],
        },
        {
          type: "p",
          text: "A useful rule: keep most of your work at fixed prices so collectors can see what you charge, and save auctions for standout pieces, new series, or moments when you already have people watching.",
        },
      ],
    },
    {
      id: "how-to-auction-your-art",
      heading: "How to auction your art on Artiq",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Choose the right piece",
              text: "Auctions reward work that stops people mid-scroll. Pick something distinctive, and photograph it as carefully as you would for a gallery.",
            },
            {
              title: "Decide the lowest price you would accept",
              text: "Work this out before you set anything up, and do not open bidding below a figure you would be content to sell at. The [pricing guide](/guides/how-to-price-art) will help you find it.",
            },
            {
              title: "List it as an auction",
              text: "In the app, create the listing and choose an auction rather than a fixed price. Add full details and set shipping, so bidders know the total cost before they commit.",
            },
            {
              title: "Tell people it is happening",
              text: "An auction with one bidder is just a sale. Share it with your followers and mailing list when it opens and again before it closes.",
            },
            {
              title: "Ship promptly when it ends",
              text: "Pack the work carefully and send it with tracking. See [how to ship art](/guides/how-to-ship-art).",
            },
          ],
        },
      ],
    },
    {
      id: "auction-houses",
      heading: "How selling art at an auction house works",
      blocks: [
        {
          type: "p",
          text: "Traditional auction houses mostly resell work by artists who already have a market. If you are wondering how to sell art at auction the traditional way, this is the usual shape of it:",
        },
        {
          type: "ul",
          items: [
            "You **consign** the work, and the house decides whether to accept it and gives an estimate.",
            "You agree a **reserve**, the confidential minimum below which the piece will not sell.",
            "If it sells, the house deducts a **seller's commission** from the hammer price, and charges the buyer a **buyer's premium** on top.",
            "If it does not reach the reserve, it goes unsold, and there may still be fees.",
          ],
        },
        {
          type: "p",
          text: "For living, emerging artists, regional auction houses, charity auctions and online auctions are more realistic. With charity auctions, ask whether you receive a share of the sale, and remember that a low result there is public.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Where can I auction my paintings?",
      a: "Online, on marketplaces with auctions such as Artiq. In person, through regional auction houses and charity auctions. Major auction houses rarely take work directly from emerging artists.",
    },
    {
      q: "How do I auction my art online?",
      a: "Choose a strong piece, decide the lowest price you would accept, list it as an auction with clear photos and shipping details, and promote it while bidding is open.",
    },
    {
      q: "Is it better to auction my art or set a price?",
      a: "Set a price when you know what your work sells for. Use an auction when demand is uncertain or when several collectors are likely to compete. Many artists do both.",
    },
    {
      q: "What does Artiq charge for auctions?",
      a: `The same ${PLATFORM_FEE_PERCENT}% commission on completed sales as for fixed-price listings. The app is free to download.`,
    },
  ],
  related: ["/sell-art-online", "/guides/how-to-price-art", "/guides/how-to-market-your-art"],
  updated: "2026-12-30",
};

export default page;
