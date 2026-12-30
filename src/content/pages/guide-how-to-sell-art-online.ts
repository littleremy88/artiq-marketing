import type { ContentPage } from "@/content/types";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "guide",
  path: "/guides/how-to-sell-art-online",
  label: "How to sell art online",
  blurb: "A step-by-step guide for beginners, from the first photo to the first sale.",
  title: "How to Sell Art Online: A Beginner's Guide | Artiq",
  description:
    "How to sell art online, step by step: choose your work, photograph and price it, pick a platform, ship safely and find your first buyers.",
  h1: "How to sell art online: a beginner's guide",
  lede: "You do not need a gallery, a website or a big following to start selling art. You need finished work, honest photos, a sensible price and somewhere buyers can find it. This guide to selling art online for beginners takes you through each step in order.",
  takeaways: [
    "Start with three to five finished pieces that belong together, not everything you have ever made.",
    "Good photos and consistent prices matter more than which platform you choose.",
    "Begin with one marketplace, learn what sells, and add channels later.",
    "Decide how you will pack and ship a piece before you list it.",
  ],
  sections: [
    {
      id: "how-artists-sell",
      heading: "How do artists sell their work online?",
      blocks: [
        {
          type: "p",
          text: "Almost every artist who sells online uses some mix of three things: a marketplace that already has buyers, a website of their own, and social media to bring people to either. Marketplaces are the fastest way to start, because payments, checkout and an audience are already there. A website gives you full control but no visitors until you bring them. Learn how to sell your art online through one of them first. The others are easy to add later.",
        },
        {
          type: "p",
          text: "If you are working out how to start selling art online, begin with a marketplace. You can compare the options in [where to sell art](/guides/where-to-sell-art).",
        },
      ],
    },
    {
      id: "choose-what-to-sell",
      heading: "Step 1: Choose what to sell",
      blocks: [
        {
          type: "p",
          text: "Pick three to five of your strongest finished pieces that look like they were made by the same person. A small, coherent group tells a buyer who you are. Twenty unrelated experiments tell them you are still deciding.",
        },
        {
          type: "p",
          text: "Decide too whether you are selling originals, prints, or both. Originals earn more per sale. [Prints](/sell-art-prints) cost less, sell more often, and let one image earn many times.",
        },
      ],
    },
    {
      id: "photograph-your-work",
      heading: "Step 2: Photograph your work",
      blocks: [
        {
          type: "p",
          text: "Online, the photo is the artwork. A phone camera is enough if you use it carefully:",
        },
        {
          type: "ul",
          items: [
            "Shoot in bright, indirect daylight. Avoid flash and direct sun.",
            "Hold the camera square to the work so the edges are parallel, then crop to the piece.",
            "Check the colors against the original and correct them if they have drifted.",
            "Add a close-up of the surface, a shot of the side or edge, and one on a wall or in a room for scale.",
          ],
        },
      ],
    },
    {
      id: "price-your-work",
      heading: "Step 3: Price it",
      blocks: [
        {
          type: "p",
          text: "Beginners tend to price by how they feel about each piece, which produces prices that make no sense side by side. Use one formula for all your work instead, by size or by time and materials, then compare the result with artists at a similar stage.",
        },
        {
          type: "p",
          text: "The full method, with worked examples and a calculator, is in [how to price art](/guides/how-to-price-art).",
        },
      ],
    },
    {
      id: "choose-where-to-sell",
      heading: "Step 4: Choose where to sell",
      blocks: [
        {
          type: "p",
          text: "The best way to sell art online when you are starting is to choose one platform and do it properly. Look at three things: whether the people browsing there are looking for art like yours, what it costs in total (listing fees, commission, payment processing, subscriptions), and how much of the work of finding buyers falls on you.",
        },
        {
          type: "callout",
          title: "Where Artiq fits",
          text: `Artiq is a marketplace app where collectors discover work in a full-screen feed designed to give emerging artists fair exposure. You can sell at a fixed price or by auction, and the commission is ${PLATFORM_FEE_PERCENT}% of completed sales. See [how to sell art online with Artiq](/sell-art-online).`,
        },
      ],
    },
    {
      id: "write-the-listing",
      heading: "Step 5: Write a listing that answers questions",
      blocks: [
        {
          type: "p",
          text: "A buyer cannot pick the piece up, so the listing has to do it for them. Include:",
        },
        {
          type: "ul",
          items: [
            "A title, and the year you made it.",
            "The medium and surface: “acrylic on canvas”, “graphite on cotton paper”.",
            "Exact dimensions, and whether that includes a frame.",
            "Whether it is an original or a print, and the edition size if it is limited.",
            "How it arrives: framed, ready to hang, rolled, or flat.",
            "Two or three sentences about the piece, in your own voice. What were you looking at, and why did it hold you?",
          ],
        },
      ],
    },
    {
      id: "plan-shipping",
      heading: "Step 6: Plan shipping before you sell",
      blocks: [
        {
          type: "p",
          text: "Work out how you would pack each piece and roughly what it would cost to send before you list it. Shipping is where new sellers lose money, either by undercharging or by paying for damage. [How to ship art](/guides/how-to-ship-art) covers materials, methods and insurance.",
        },
      ],
    },
    {
      id: "find-first-buyers",
      heading: "Step 7: Find your first buyers",
      blocks: [
        {
          type: "p",
          text: "First sales usually come from people one step removed from you: friends of friends, followers, someone who saw a piece in progress. Tell people your work is for sale and make it easy to find. Share the finished piece, the process behind it, and a direct link to buy.",
        },
        {
          type: "p",
          text: "You do not need to be everywhere. One social platform used consistently beats four used occasionally. [How to market your art](/guides/how-to-market-your-art) explains which to choose.",
        },
      ],
    },
    {
      id: "look-after-the-sale",
      heading: "Step 8: Look after the sale",
      blocks: [
        {
          type: "p",
          text: "When something sells, ship it quickly, send the tracking number, and include a handwritten note and a [certificate of authenticity](/certificate-of-authenticity-template). A collector who has a good first experience is the most likely person to buy from you again.",
        },
      ],
    },
    {
      id: "make-money-selling-art-online",
      heading: "How to make money selling art online",
      blocks: [
        {
          type: "p",
          text: "Selling a piece and making money are different things. To see what you actually earn, subtract materials, packaging, shipping you did not charge for, and the platform's fees from the sale price. Then look at how long the piece took.",
        },
        {
          type: "p",
          text: "Artists who earn steadily online tend to do three things: they keep making and listing new work, they offer more than one price point, and they raise prices gradually as pieces sell. For the wider picture, read [how to make money as an artist](/guides/how-to-make-money-as-an-artist).",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common mistakes when you start selling art online",
      blocks: [
        {
          type: "ul",
          items: [
            "**Waiting until everything is perfect.** List a few good pieces and improve as you go.",
            "**Dark or crooked photos.** They cost more sales than any pricing decision.",
            "**Pricing too low to cover your costs**, then resenting every sale.",
            "**Vague listings** with no size, no medium and no mention of framing.",
            "**Listing once and disappearing.** New work and regular posts are what keep people coming back.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I sell my art online for the first time?",
      a: "Choose a few finished pieces, photograph them in good light, price them with one consistent formula, and list them on a marketplace with full details. Then tell people they are for sale.",
    },
    {
      q: "How can I sell my art online without a website?",
      a: "Use a marketplace. It gives you a profile, listings, checkout and payment without building anything. You can add your own site later if you need one.",
    },
    {
      q: "What is the best way to sell art online?",
      a: "For most beginners, one art marketplace plus one social platform to bring people to it. It is the least setup for the most reach, and you will learn quickly what sells.",
    },
    {
      q: "How do I sell original art online safely?",
      a: "Take payment through a platform or processor rather than by direct transfer, keep your conversation with the buyer on that platform, ship with tracking, and insure anything valuable.",
    },
    {
      q: "How long does it take to make a first sale?",
      a: "It varies widely, from days to months. Clear photos, fair prices and regularly sharing new work are the things within your control that shorten the wait.",
    },
  ],
  related: ["/guides/where-to-sell-art", "/guides/how-to-price-art", "/sell-art-online"],
  updated: "2026-12-30",
};

export default page;
