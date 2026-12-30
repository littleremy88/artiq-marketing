import type { ContentPage } from "@/content/types";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "guide",
  path: "/guides/how-to-make-money-as-an-artist",
  label: "Make money as an artist",
  blurb: "Ten income streams artists actually use, and how to combine them into a living.",
  title: "How to Make Money as an Artist: 10 Income Streams | Artiq",
  description:
    "How to make money as an artist: ten income streams, from originals and prints to commissions, licensing and teaching, plus how to start an art business.",
  h1: "How to make money as an artist",
  lede: "Very few artists live on one source of income. The ones who make a living from art usually combine three or four, so a slow month in one is covered by another. Here are ten ways artists make money, and how to build your own mix.",
  takeaways: [
    "Most working artists combine several income streams rather than relying on one.",
    "Start with the one closest to what you already do, make it work, then add the next.",
    "Prints, licensing and digital products can earn repeatedly from work you have already made.",
    "Treat it as a business from the first sale: track income and costs, and keep prices consistent.",
  ],
  sections: [
    {
      id: "income-streams",
      heading: "How do artists make money? 10 income streams",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Selling originals",
              text: "The highest price per piece and the core of most art practices. You can sell through marketplaces, galleries, fairs and your own studio. See [how to sell art online](/guides/how-to-sell-art-online).",
            },
            {
              title: "Selling prints",
              text: "One image, many sales, at prices more people can afford. See how to [make and sell art prints](/sell-art-prints).",
            },
            {
              title: "Commissions",
              text: "Portraits, pets, homes and custom pieces made to order. Take a deposit, agree the size, timing and number of revisions in writing, and price above your usual rate, because the buyer is directing your time.",
            },
            {
              title: "Licensing",
              text: "A company pays to use your image on its products, packaging or publications, for a fee or a royalty. You keep the artwork and the copyright.",
            },
            {
              title: "Teaching and workshops",
              text: "Classes in person or online, from a one-off workshop to a recorded course. Steady, and it builds an audience that also buys work.",
            },
            {
              title: "Digital products",
              text: "Brushes, templates, printable art, tutorials and reference packs. Made once and sold many times.",
            },
            {
              title: "Memberships and patronage",
              text: "Supporters pay monthly for early access, behind-the-scenes posts or small rewards. It needs an audience first, but it smooths uneven income.",
            },
            {
              title: "Grants, residencies and prizes",
              text: "Funding for a project or time to make it. Competitive and slow, but they pay for work that would not otherwise be made and strengthen your CV.",
            },
            {
              title: "Murals and commercial work",
              text: "Businesses, councils and developers pay for murals, installations and illustration. Budgets are larger, and so are the briefs and the contracts.",
            },
            {
              title: "Fairs and markets",
              text: "Direct sales and direct feedback in a single weekend. See [where to sell art near you](/guides/sell-art-near-me).",
            },
          ],
        },
      ],
    },
    {
      id: "make-money-with-your-medium",
      heading: "How to make money with art in your medium",
      blocks: [
        { type: "h3", text: "How to make money painting" },
        {
          type: "p",
          text: "Painters earn mainly from originals, backed by prints of their strongest pieces and by commissions. Work in series, so a collector who misses one painting can buy the next, and offer more than one size. You can [sell paintings](/sell-paintings) online alongside any gallery or fair you use.",
        },
        { type: "h3", text: "How to make money drawing" },
        {
          type: "p",
          text: "Drawing lends itself to commissions, especially portraits, and to illustration work for clients. Original drawings sell at accessible prices, and clean line work reproduces well as prints. Here is how to [sell drawings](/sell-drawings).",
        },
      ],
    },
    {
      id: "passive-income-for-artists",
      heading: "Passive income for artists",
      blocks: [
        {
          type: "p",
          text: "Nothing is truly passive. Everything here takes work to set up and some to maintain. But these streams can keep earning from work you have already finished:",
        },
        {
          type: "ul",
          items: [
            "**Open-edition prints**, printed to order or in small batches.",
            "**Print-on-demand products**, where a service prints and ships for you.",
            "**Licensing** an existing image to more than one client.",
            "**Digital downloads** and recorded courses.",
          ],
        },
        {
          type: "p",
          text: "They pay little per sale, so they depend on volume, which depends on people finding your work. Building an audience is the real work behind passive income.",
        },
      ],
    },
    {
      id: "side-hustles-for-artists",
      heading: "Side hustles for artists",
      blocks: [
        {
          type: "p",
          text: "If you have a job and a few hours a week, choose side hustles that fit in small blocks of time and do not need stock: commissions with a waiting list, a monthly print release, a market stall once a month, a weekend workshop, or freelance illustration. Pick one, run it for three months, and look at what it earned per hour before adding another.",
        },
      ],
    },
    {
      id: "how-to-start-an-art-business",
      heading: "How to start an art business",
      blocks: [
        {
          type: "p",
          text: "The moment you sell a piece, you are running a small business. Treating it like one early saves trouble later:",
        },
        {
          type: "ol",
          items: [
            "**Decide what you sell and to whom.** A sentence is enough: “small oil landscapes for people furnishing a first home.”",
            "**Set your prices** with one method and write them down. See [how to price art](/guides/how-to-price-art).",
            "**Choose where you will sell**, starting with one channel. See [where to sell art](/guides/where-to-sell-art).",
            "**Keep money separate.** Use a separate account for art income and costs, and record every sale and every receipt.",
            "**Check the rules where you live** on registering a business, sales tax and income tax. They vary a great deal, so ask an accountant or your local small business office.",
            "**Keep records of your work**: images, sizes, prices, where each piece is and who bought it.",
            "**Tell people.** A mailing list and one social platform are enough to begin. See [how to market your art](/guides/how-to-market-your-art).",
          ],
        },
        {
          type: "p",
          text: "Looking for art business ideas beyond selling pieces? The list at the top of this page is the place to start: teaching, licensing, commissions and products can all stand on their own.",
        },
      ],
    },
    {
      id: "keep-more-of-each-sale",
      heading: "Keep more of each sale",
      blocks: [
        {
          type: "p",
          text: `How to make money selling art is partly about selling more and partly about keeping more. Where you sell decides the second part. A gallery commonly keeps around half. Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales, and you can sell originals and prints at a fixed price or by auction. If you are working out how to make a living as an artist, both numbers belong in your plan. See how to [sell art online](/sell-art-online) with Artiq.`,
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do artists make money?",
      a: "Through a mix of selling originals and prints, commissions, licensing, teaching, digital products, grants and commercial projects. Most rely on several of these at once.",
    },
    {
      q: "Can you make a living as an artist?",
      a: "Yes, though it usually takes time and more than one source of income. Many artists build up gradually alongside other work, and move across as their art income becomes dependable.",
    },
    {
      q: "How can I make money with art as a beginner?",
      a: "Start with what needs the least setup: sell a few originals or prints on a marketplace, and take small commissions from people you know. Add other streams once those are working.",
    },
    {
      q: "What is the most profitable way to sell art?",
      a: "Selling directly to buyers, online or in person, leaves you the largest share of each sale. Prints and licensing can be more profitable over time, because one image earns repeatedly.",
    },
  ],
  related: [
    "/guides/how-to-sell-art-online",
    "/guides/how-to-price-art",
    "/guides/how-to-market-your-art",
  ],
  updated: "2026-12-30",
};

export default page;
