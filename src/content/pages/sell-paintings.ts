import abstractPainting from "@/assets/artwork-3.jpg";
import type { ContentPage } from "@/content/types";
import { ARTIST_SHARE_PERCENT, PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "landing",
  path: "/sell-paintings",
  label: "Sell paintings",
  blurb: "Where to sell your paintings, and how to list oils, acrylics and watercolors so they sell.",
  title: "Sell My Paintings Online: Where and How | Artiq",
  description: `Wondering "where can I sell my paintings?" Sell paintings online with Artiq: list oils, acrylics and watercolors in a collector feed and keep ${ARTIST_SHARE_PERCENT}%.`,
  h1: "Sell your paintings online",
  lede: "If you have been asking “where can I sell my paintings?”, start here. Artiq puts original paintings in front of collectors in a full-screen feed, and you keep far more of the sale than a gallery split would leave you.",
  image: { src: abstractPainting, alt: "Abstract painting in pink, coral and gold leaf" },
  highlights: [
    {
      title: "Made for originals",
      text: "In the feed, each painting fills the whole screen. It is seen on its own, not as one thumbnail among fifty.",
    },
    {
      title: `Keep ${ARTIST_SHARE_PERCENT}%`,
      text: `Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales. A traditional gallery commonly keeps around half.`,
    },
    {
      title: "Oils to watercolors",
      text: "Sell oil paintings, acrylics, watercolors, abstract art and mixed media, at a fixed price or by auction.",
    },
  ],
  sections: [
    {
      id: "where-to-sell-paintings",
      heading: "Where to sell paintings",
      blocks: [
        {
          type: "p",
          text: "There is no single best place to sell paintings. Most working painters use two or three of these at once:",
        },
        {
          type: "ul",
          items: [
            "**Art marketplaces and apps** like Artiq, where collectors come specifically to look at art and checkout is handled for you.",
            "**Galleries and consignment shops**, which bring credibility and foot traffic in exchange for a large share of the sale. See [how to get your art in a gallery](/guides/how-to-get-your-art-in-a-gallery).",
            "**Art fairs, markets and open studios**, where people can see texture and scale in person. See [where to sell art near you](/guides/sell-art-near-me).",
            "**Your own website and social media**, which you control completely but have to bring every visitor to yourself.",
          ],
        },
        {
          type: "p",
          text: "For a fuller comparison, read [where to sell art](/guides/where-to-sell-art).",
        },
      ],
    },
    {
      id: "how-to-sell-paintings",
      heading: "How to sell your paintings on Artiq",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Photograph the painting properly",
              text: "Shoot in even daylight with the camera square to the canvas. Add a close-up of the brushwork, a shot of the edges, and one on a wall for scale.",
            },
            {
              title: "Describe it like a label",
              text: "Give the medium and support (oil on linen, acrylic on panel), the exact size, the year, and whether it comes framed or ready to hang.",
            },
            {
              title: "Price it and set shipping",
              text: "Pick a fixed price or an auction, then set shipping for that piece. The [pricing guide](/guides/how-to-price-art) covers formulas for oil, acrylic and watercolor paintings.",
            },
            {
              title: "Pack it well and ship with tracking",
              text: "A painting that arrives damaged is a refund. Follow [how to ship paintings](/guides/how-to-ship-art) before your first sale, not after.",
            },
          ],
        },
      ],
    },
    {
      id: "by-medium",
      heading: "How to sell paintings in each medium",
      blocks: [
        { type: "h3", text: "Selling oil paintings" },
        {
          type: "p",
          text: "Oil paint can feel dry to the touch long before it has cured. Do not wrap or ship a painting that is still soft, and say in the listing whether the piece has been varnished. If you sell oil paintings online often, build the drying time into your schedule so a sale never catches you with a wet canvas.",
        },
        { type: "h3", text: "Selling acrylic and watercolor paintings" },
        {
          type: "p",
          text: "Acrylics are the easiest paintings to ship: light, flexible and quick to dry. Watercolors and other works on paper need a rigid flat mailer and protection from moisture, and collectors will want to know the paper weight and whether a mat or frame is included.",
        },
        { type: "h3", text: "Selling abstract art" },
        {
          type: "p",
          text: "Abstract work is judged on color and scale, and both are easy to lose in a photo. To sell abstract art online, check your colors on a second screen and include a room shot, so a buyer can picture a 48-inch canvas over their own sofa.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Where can I sell my paintings?",
      a: "Online, through art marketplaces and apps like Artiq, your own website, or social media. In person, through galleries, consignment shops, art fairs and open studios. Most painters combine an online marketplace with one or two local outlets.",
    },
    {
      q: "What is the best place to sell paintings?",
      a: "The one where your kind of buyer already is. If you want collectors to discover original work without building your own audience first, a dedicated art marketplace is the shortest route. The guide to [where to sell art](/guides/where-to-sell-art) compares the options.",
    },
    {
      q: "How do I sell my paintings online if I have never sold before?",
      a: "Start with three to five of your strongest pieces, photograph them well, price them consistently, and list them. The [beginner's guide to selling art online](/guides/how-to-sell-art-online) goes through each step.",
    },
    {
      q: "Can I sell original paintings and prints of them?",
      a: "Yes. List the original painting as an Original and any reproductions as Prints. See [sell art prints](/sell-art-prints) for how to make and price editions.",
    },
    {
      q: "What does Artiq charge to sell a painting?",
      a: `A ${PLATFORM_FEE_PERCENT}% commission on completed sales, which covers payment processing. The app is free to download.`,
    },
  ],
  related: ["/sell-art-online", "/guides/how-to-price-art", "/guides/how-to-ship-art"],
  updated: "2026-12-30",
};

export default page;
