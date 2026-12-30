import inkLandscape from "@/assets/artwork-2.jpg";
import type { ContentPage } from "@/content/types";
import { ARTIST_SHARE_PERCENT, PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "landing",
  path: "/sell-art-prints",
  label: "Sell art prints",
  blurb: "How to make prints of your art, price an edition, and sell prints online.",
  title: "Sell Art Prints Online: Make and Sell Prints | Artiq",
  description: `Sell art prints online with Artiq. Learn how to make prints of your art, price an edition, and list prints beside your originals. Keep ${ARTIST_SHARE_PERCENT}%.`,
  h1: "Sell art prints online",
  lede: "An original sells once. A print lets the same image reach the people who loved it but could not stretch to the original. On Artiq, prints are labeled as prints and sit right beside your originals.",
  image: { src: inkLandscape, alt: "Ink-wash landscape of a mountain above misty forest" },
  highlights: [
    {
      title: "Labeled as prints",
      text: "Every Artiq listing says Original or Print, and collectors can filter by it in the feed and in search.",
    },
    {
      title: `Keep ${ARTIST_SHARE_PERCENT}%`,
      text: `Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales, and it covers payment processing.`,
    },
    {
      title: "A lower way in",
      text: "Prints give new collectors an affordable first piece and a reason to keep following your work.",
    },
  ],
  sections: [
    {
      id: "how-to-make-prints",
      heading: "How to make prints of your art",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Capture the original at high resolution",
              text: "Scan flat work, or photograph it square-on in even light with no glare. You need at least 300 pixels per inch at the size you plan to print.",
            },
            {
              title: "Correct the color against the original",
              text: "Hold the artwork next to your screen and adjust until they match. Remove dust and straighten the edges, but do not “improve” the piece into something it is not.",
            },
            {
              title: "Choose how to print",
              text: "A local print shop or fine art lab gives you the most control and a person to talk to. Printing at home works if you have a pigment-ink printer. Print-on-demand services remove the work of fulfilment but take most of the margin.",
            },
            {
              title: "Pick archival materials",
              text: "Giclée printing with pigment inks on acid-free cotton or alpha-cellulose paper is the standard for prints meant to last. Say what the paper is in your listing.",
            },
            {
              title: "Proof, then sign and number",
              text: "Always order one proof before a run. Sign each print, and if the edition is limited, number it (for example 3/25) and keep a record.",
            },
          ],
        },
      ],
    },
    {
      id: "open-or-limited",
      heading: "Open or limited edition?",
      blocks: [
        {
          type: "table",
          head: ["", "Open edition", "Limited edition"],
          rows: [
            ["How many", "As many as sell", "A fixed number you decide up front"],
            ["Price", "Lower", "Higher, because the edition is scarce"],
            ["Signed and numbered", "Optional", "Expected"],
            ["Best for", "Popular images and first-time buyers", "Your strongest work and returning collectors"],
          ],
        },
        {
          type: "p",
          text: "Whichever you choose, do not change it later. Reopening a sold-out limited edition is the quickest way to lose a collector's trust. A [certificate of authenticity](/certificate-of-authenticity-template) recording the edition number helps buyers and protects you.",
        },
      ],
    },
    {
      id: "how-to-sell-art-prints",
      heading: "How to sell art prints on Artiq",
      blocks: [
        {
          type: "ol",
          items: [
            "[Download the app](/download) and set up your artist profile.",
            "Create a listing for the print and label it Print. Give the print size, paper, edition and whether it is signed.",
            "Set the price and the shipping cost. Flat prints ship between rigid boards. Larger ones can be rolled in a tube.",
            "When it sells, pack it, send it with tracking, and mark that number off your edition record.",
          ],
        },
      ],
    },
    {
      id: "pricing-prints",
      heading: "How to price prints",
      blocks: [
        {
          type: "p",
          text: "Add up what one print really costs you: printing, packaging, and the commission on the sale. A common starting point is to charge two to four times that cost, then adjust for size and edition. Keep a clear gap between your prints and your originals so neither undercuts the other.",
        },
        {
          type: "p",
          text: "For the thinking behind the numbers, see [how to price art](/guides/how-to-price-art).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I make prints of my art to sell?",
      a: "Scan or photograph the original at 300 pixels per inch or more, color-correct the file against the artwork, and have it printed with pigment inks on archival paper by a print shop, a fine art lab or your own printer. Order a proof before printing a run.",
    },
    {
      q: "How do I sell prints online?",
      a: "List each print with its size, paper and edition details on a marketplace where people buy art, price it to cover your costs with a margin, and ship it flat or in a tube with tracking.",
    },
    {
      q: "Do I need permission to sell prints of my own art?",
      a: "No. You keep the copyright in your own original work, including after you sell the original, unless you have signed it away. You do need permission to make prints of anyone else's work.",
    },
    {
      q: "What does Artiq charge to sell prints?",
      a: `A ${PLATFORM_FEE_PERCENT}% commission on completed sales. The app is free to download.`,
    },
  ],
  related: ["/sell-photography", "/sell-digital-art", "/certificate-of-authenticity-template"],
  updated: "2026-12-30",
};

export default page;
