import type { ContentPage } from "@/content/types";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "guide",
  path: "/guides/where-to-sell-art",
  label: "Where to sell art",
  blurb: "Marketplaces, print-on-demand, your own site, galleries and fairs, compared honestly.",
  title: "Where to Sell Art: Best Places Online & Offline | Artiq",
  description:
    "Where to sell art, compared: art marketplaces, Etsy, print-on-demand, your own website, galleries and fairs. Find the best place to sell your art.",
  h1: "Where to sell art: the best places online and in person",
  lede: "“Where can I sell my art?” has a dozen answers, and the right one depends on what you make and how much selling you want to do yourself. This guide compares the main places to sell art so you can choose two or three that suit you.",
  takeaways: [
    "There is no single best place to sell art. Match the channel to your work and your buyer.",
    "Marketplaces bring an audience. Your own website brings control. Galleries bring credibility at the highest cost.",
    "Add up every fee, not just the headline commission.",
    "Most artists do best with one online marketplace, one social platform and one local outlet.",
  ],
  sections: [
    {
      id: "comparison",
      heading: "Places to sell art at a glance",
      blocks: [
        {
          type: "table",
          head: ["Where", "Best for", "What it costs you", "Work on your side"],
          rows: [
            [
              "Art marketplaces and apps",
              "Original art and editions sold to people looking for art",
              "A commission on each sale",
              "Listing, packing and shipping",
            ],
            [
              "General handmade marketplaces",
              "Lower-priced pieces, prints and craft-adjacent work",
              "Listing, transaction and payment fees, often ads",
              "Standing out in search among many sellers",
            ],
            [
              "Print-on-demand sites",
              "Designs that work as prints and products",
              "Most of the retail price. You earn a margin",
              "Uploading and promoting. They print and ship",
            ],
            [
              "Your own website",
              "Artists who already have an audience",
              "A monthly fee plus payment processing",
              "Everything, including bringing every visitor",
            ],
            [
              "Social media",
              "Finding fans and starting conversations",
              "Your time",
              "Constant posting, and handling payment yourself",
            ],
            [
              "Galleries and consignment",
              "Credibility and higher-priced originals",
              "Commonly around half the sale price",
              "Getting accepted, then delivering work",
            ],
            [
              "Art fairs and markets",
              "Meeting buyers and selling on the day",
              "Booth fees, travel and display",
              "Long days on your feet",
            ],
          ],
        },
      ],
    },
    {
      id: "where-to-sell-art-online",
      heading: "Where to sell art online",
      blocks: [
        {
          type: "p",
          text: "Searches like “where to sell my art” and “where can I sell my art online” lead to the same five kinds of site. Nearly all art selling websites, and all the places to sell art online worth your time, belong to one of them.",
        },
        { type: "h3", text: "Art marketplaces and apps" },
        {
          type: "p",
          text: "These are websites to sell your art where everyone browsing came for art. Some are open to any artist. Others are curated online galleries that choose who they feature and take a larger commission in return. The advantages are an existing audience and a checkout you do not have to build.",
        },
        {
          type: "p",
          text: `[Artiq](/sell-art-online) is in this group. Collectors discover work in a full-screen feed, artists sell at a fixed price or by auction, and the commission is ${PLATFORM_FEE_PERCENT}% of completed sales.`,
        },
        { type: "h3", text: "General marketplaces such as Etsy" },
        {
          type: "p",
          text: "Etsy has an enormous number of shoppers, and original art is allowed. It is also crowded, search-driven, and built around gifts and handmade goods more than collecting. It suits smaller, lower-priced work better than large originals. See [Etsy alternatives for artists](/guides/etsy-alternatives-for-artists) for a closer look.",
        },
        { type: "h3", text: "Print-on-demand sites" },
        {
          type: "p",
          text: "Services such as Fine Art America, Redbubble and Society6 print your image on paper, canvas and products when someone orders, then ship it for you. You never touch stock, but you earn only a margin on each sale, and you compete with a very large catalog.",
        },
        { type: "h3", text: "Your own website" },
        {
          type: "p",
          text: "A site built with a store builder gives you your own address, your own design and your customers' email addresses. It is the best long-term home for an artist with an audience, and a quiet one for an artist without, because nobody arrives unless you send them.",
        },
        { type: "h3", text: "Social media" },
        {
          type: "p",
          text: "Instagram, TikTok and Pinterest are where many collectors first see an artist's work. They are better at starting relationships than completing sales, so most artists use them to send people to a marketplace or a site. More in [how to market your art](/guides/how-to-market-your-art).",
        },
      ],
    },
    {
      id: "where-to-sell-art-in-person",
      heading: "Where to sell art in person",
      blocks: [
        {
          type: "p",
          text: "Art sells differently when people can stand in front of it. Galleries, consignment shops, art fairs, markets, open studios and local businesses all give buyers that chance.",
        },
        {
          type: "ul",
          items: [
            "For local options and how each one works, read [where to sell art near you](/guides/sell-art-near-me).",
            "For gallery representation, read [how to get your art in a gallery](/guides/how-to-get-your-art-in-a-gallery).",
          ],
        },
      ],
    },
    {
      id: "how-to-choose",
      heading: "How to choose the best place to sell your art",
      blocks: [
        {
          type: "p",
          text: "Start from your own situation rather than from a list of the best sites to sell art online:",
        },
        {
          type: "ul",
          items: [
            "**You are new and have no audience.** Choose a marketplace built around discovery, where buyers can find you without searching for your name.",
            "**You sell originals at higher prices.** Choose places where people come to collect: art marketplaces, galleries and fairs.",
            "**Your images suit reproduction.** Sell your own [print editions](/sell-art-prints), or use print-on-demand if you would rather not handle orders.",
            "**You already have followers or a mailing list.** Add your own website so those buyers come straight to you.",
            "**You like meeting people.** Add a market, a fair or an open studio a few times a year.",
          ],
        },
        {
          type: "p",
          text: "Then compare the real cost. Add listing fees, commission, payment processing, advertising and subscriptions together, and ask what you would keep from a typical sale.",
        },
      ],
    },
    {
      id: "more-than-one",
      heading: "Selling in more than one place",
      blocks: [
        {
          type: "p",
          text: "Most artists sell through several channels, and that is sensible as long as you keep two rules. Charge the same price for the same piece everywhere, so no buyer or gallery feels undercut. And when an original sells, take it down everywhere else the same day.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Where can I sell my art?",
      a: "Online through art marketplaces and apps, general marketplaces, print-on-demand sites, your own website and social media. In person through galleries, consignment shops, art fairs, markets and open studios.",
    },
    {
      q: "What is the best website to sell art?",
      a: "It depends on the work. Among websites to sell art, art-specific marketplaces suit originals and editions, general marketplaces suit lower-priced pieces, and print-on-demand suits designs. The best site to sell art is the one whose visitors already buy work like yours.",
    },
    {
      q: "Where do artists sell their work when they are starting out?",
      a: "Usually on one online marketplace, promoted through one social platform, with local fairs or markets alongside. Galleries tend to come later, once there is a body of work and some sales history.",
    },
    {
      q: "What is the best platform to sell art for beginners?",
      a: "One that gives you an audience, a simple way to list, and low costs until you sell. A marketplace does this better than a website you would have to build and promote yourself.",
    },
    {
      q: "Where is the best place to sell art online without paying a lot in fees?",
      a: `Compare the total: commission, payment processing and any monthly charge. Artiq, for example, takes ${PLATFORM_FEE_PERCENT}% of completed sales, which covers payment processing, and the app is free to download.`,
    },
  ],
  related: [
    "/guides/etsy-alternatives-for-artists",
    "/guides/sell-art-near-me",
    "/guides/how-to-sell-art-online",
  ],
  updated: "2026-12-30",
};

export default page;
