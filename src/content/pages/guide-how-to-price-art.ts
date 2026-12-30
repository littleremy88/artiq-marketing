import type { ContentPage } from "@/content/types";
import { PLATFORM_FEE_PERCENT, formatUsd, platformFeeOn } from "@/lib/fees";

const EXAMPLE_PRICE = 800;

const page: ContentPage = {
  kind: "guide",
  path: "/guides/how-to-price-art",
  label: "How to price art",
  blurb: "Three pricing formulas with worked examples, and a calculator to try them.",
  title: "How to Price Art: Formulas, Examples & Calculator | Artiq",
  description:
    "How to price art with confidence. Three formulas artists use to price paintings and drawings, worked examples, and a free art pricing calculator.",
  h1: "How to price art",
  lede: "Pricing is the part of selling that artists dread most, and the part buyers notice first. Learning how to price your art does not take a perfect number. It takes a method you can explain and apply to everything you make. This art pricing guide gives you three, with a calculator to try them.",
  takeaways: [
    "Pick one formula and use it for all your work, so your prices make sense next to each other.",
    "Pricing by size is the simplest method to keep consistent. Time and materials is a good floor.",
    "Check the result against artists at a similar stage, working at a similar size in a similar medium.",
    "Charge the same price everywhere, and raise prices gradually as work sells.",
  ],
  sections: [
    {
      id: "price-by-square-inch",
      heading: "Method 1: Price by the square inch",
      blocks: [
        {
          type: "p",
          text: "Multiply the width by the height to get the area, then multiply by a rate per square inch.",
        },
        {
          type: "callout",
          title: "Width × height × rate",
          text: `A 16 × 20 inch painting is 320 square inches. At $2.50 per square inch, the price is **${formatUsd(EXAMPLE_PRICE)}**.`,
        },
        {
          type: "p",
          text: "This is how many painters decide how to price a painting, because it is easy to apply and easy to explain. To find your rate, take a piece you have sold, or a price you are confident in, and divide it by its area. Then use that rate for the rest of your work.",
        },
        {
          type: "p",
          text: "One weakness: area grows fast. Double both sides and the price quadruples, which can make large pieces too expensive and small ones too cheap. If that happens, use a slightly lower rate for big work or try the next method.",
        },
      ],
    },
    {
      id: "price-by-linear-inch",
      heading: "Method 2: Price by the linear inch",
      blocks: [
        {
          type: "p",
          text: "Add the width and the height, then multiply by a rate per linear inch.",
        },
        {
          type: "callout",
          title: "(Width + height) × rate",
          text: "The same 16 × 20 inch painting is 36 linear inches. At $20 per linear inch, the price is **$720**. A 32 × 40 inch painting at the same rate is $1,440: twice the price, not four times.",
        },
        {
          type: "p",
          text: "Linear pricing keeps a range of sizes in proportion, which suits artists who work both small and large.",
        },
      ],
    },
    {
      id: "price-by-time-and-materials",
      heading: "Method 3: Price by time and materials",
      blocks: [
        {
          type: "p",
          text: "Multiply the hours you worked by an hourly rate, then add the cost of materials and framing.",
        },
        {
          type: "callout",
          title: "(Hours × hourly rate) + materials",
          text: "Twelve hours at $30 an hour is $360. Add $60 for canvas, paint and varnish, and the price is **$420**.",
        },
        {
          type: "p",
          text: "This method makes sure you are paid for your work, so it is a useful floor, and the natural way to decide how to price artwork made on commission. Its flaw is that buyers do not pay for hours. A piece that took you twice as long is not worth twice as much to them, and as you get faster your prices should not fall.",
        },
      ],
    },
    {
      id: "art-pricing-calculator",
      heading: "Art pricing calculator",
      blocks: [
        {
          type: "p",
          text: "Enter your own numbers to compare a size-based price with a time-based one. If the two are far apart, the truth is usually somewhere between.",
        },
        { type: "widget", widget: "pricing-calculator" },
      ],
    },
    {
      id: "price-by-medium",
      heading: "How to price paintings by medium",
      blocks: [
        {
          type: "p",
          text: "The formulas are the same for every medium. What changes is the rate, because materials, conventions and what buyers expect all differ.",
        },
        { type: "h3", text: "How to price oil paintings" },
        {
          type: "p",
          text: "Oils tend to sit at the top of an artist's range. Materials cost more, the work takes longer to finish and cure, and collectors have long treated oil as the premium medium. If you work in several media, it is reasonable for your oil rate to be the highest.",
        },
        { type: "h3", text: "How to price acrylic paintings" },
        {
          type: "p",
          text: "Acrylic paintings are usually priced at or a little below oils of the same size. There is no rule that says they must be cheaper. If your acrylic work is your best work, price it that way.",
        },
        { type: "h3", text: "How to price watercolor paintings and drawings" },
        {
          type: "p",
          text: "Works on paper generally sell for less than works on canvas of the same size, and they need framing behind glass, which adds cost for the buyer. Decide whether your price includes a mat or frame, and say so.",
        },
        { type: "h3", text: "How to price original art against prints" },
        {
          type: "p",
          text: "Keep a clear gap. A print should cost a fraction of the original, and a limited edition more than an open one. See [sell art prints](/sell-art-prints) for how to cost an edition.",
        },
      ],
    },
    {
      id: "check-the-market",
      heading: "Check your price against the market",
      blocks: [
        {
          type: "p",
          text: "A formula gives you consistency. The market tells you whether the number is realistic. Find five to ten artists who are at a similar stage to you, working in a similar medium, style and size, and look at what their work actually sells for, not just what is listed.",
        },
        {
          type: "p",
          text: "If your formula puts you far above them, lower your rate until you have a sales history. If it puts you far below, raise it. Underpricing does not make work sell faster. It makes it look less serious.",
        },
      ],
    },
    {
      id: "fees-framing-shipping",
      heading: "Account for fees, framing and shipping",
      blocks: [
        {
          type: "p",
          text: `Your price has to survive whatever the sales channel takes. A gallery that keeps half leaves you ${formatUsd(EXAMPLE_PRICE / 2)} from an ${formatUsd(EXAMPLE_PRICE)} painting. On Artiq, the ${PLATFORM_FEE_PERCENT}% commission on the same sale is ${formatUsd(platformFeeOn(EXAMPLE_PRICE))}, leaving you ${formatUsd(EXAMPLE_PRICE - platformFeeOn(EXAMPLE_PRICE))}.`,
        },
        {
          type: "p",
          text: "Even so, charge the same price for the same piece everywhere. Collectors and galleries both notice when a work is cheaper somewhere else. Set one retail price that works in your most expensive channel, and enjoy the better margin in the others.",
        },
        {
          type: "p",
          text: "Treat framing as a cost to recover, and decide whether shipping is included or charged separately. On Artiq you set shipping on each work, so the price of the piece can stay the same wherever the buyer lives.",
        },
      ],
    },
    {
      id: "raising-prices",
      heading: "When and how to raise your prices",
      blocks: [
        {
          type: "ul",
          items: [
            "Raise prices when work is selling steadily, not on a calendar.",
            "Move in small steps, around 10 to 20 percent at a time, and apply the increase to new work across the board.",
            "Avoid lowering prices in public. If something is not selling, take it down, rethink it, or offer a smaller piece or a print instead.",
            "Keep a simple record of every sale: the piece, its size, the price and where it sold. That record is your pricing guide for next year.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do artists price their work?",
      a: "Most use a formula based on size, either per square inch or per linear inch, then adjust for medium and compare against similar artists. Others start from time and materials. What matters is applying one method consistently.",
    },
    {
      q: "How do you price art as a beginner?",
      a: "Work out your time and materials so you know your floor, choose a modest rate per square or linear inch that lands near comparable emerging artists, and use it for everything. Raise it as pieces sell.",
    },
    {
      q: "I have no idea how to price my art. Where do I start?",
      a: "Measure one finished piece, put its size into the calculator above with a modest rate, and compare the result with three artists at your stage. Adjust the rate until the number feels defensible, then use it for everything.",
    },
    {
      q: "How much should I charge for my art?",
      a: "Enough to cover materials, your time, and the fees of wherever you sell, and in line with artists at a similar stage. The calculator above gives you a starting figure from either your sizes or your hours.",
    },
    {
      q: "How much should I sell my art for if I have never sold anything?",
      a: "Start near the lower end of what comparable artists charge, but never below your costs. A first sale at a fair price is worth more than a high price that never sells, and you can raise prices once you have a record.",
    },
    {
      q: "Should I price a painting differently if it took longer?",
      a: "Not usually. Two paintings of the same size and quality should cost about the same, however long each took. Buyers compare what they can see.",
    },
    {
      q: "How do I price a painting that includes a frame?",
      a: "Price the painting with your usual formula, then add what the frame cost you. State in the listing that the frame is included.",
    },
  ],
  related: ["/guides/how-to-sell-art-online", "/sell-art-online", "/guides/how-to-ship-art"],
  updated: "2026-12-30",
};

export default page;
