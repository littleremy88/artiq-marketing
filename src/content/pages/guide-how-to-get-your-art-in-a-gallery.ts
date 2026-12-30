import type { ContentPage } from "@/content/types";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "guide",
  path: "/guides/how-to-get-your-art-in-a-gallery",
  label: "Get into a gallery",
  blurb: "How to find the right galleries, prepare a submission, and approach them well.",
  title: "How to Get Your Art in a Gallery: Step by Step | Artiq",
  description:
    "How to get your art in a gallery: find galleries accepting submissions, prepare a portfolio, approach them properly and understand representation.",
  h1: "How to get your art in a gallery",
  lede: "Galleries turn down most of what they are sent, and usually not because the work is weak. It is the wrong fit, the wrong moment, or it arrived the wrong way. Knowing how to get your artwork into a gallery is mostly knowing which galleries to choose, what to send, how to approach them, and what to do while you wait.",
  takeaways: [
    "Fit matters more than quality. Approach galleries that already show work related to yours.",
    "Follow each gallery's submission guidelines exactly. If they do not accept submissions, build a relationship instead.",
    "Have a coherent body of recent work, good images, a statement, a bio and a CV ready before you contact anyone.",
    "Gallery representation is one route, not the only one. Keep selling directly while you pursue it.",
  ],
  sections: [
    {
      id: "what-galleries-want",
      heading: "What galleries are looking for",
      blocks: [
        {
          type: "p",
          text: "A commercial gallery earns its living from a share of what it sells, so it is asking one question: can we sell this to our collectors, over several years? That means it looks for:",
        },
        {
          type: "ul",
          items: [
            "**A consistent body of work**, usually 10 to 20 recent pieces that clearly belong together.",
            "**A recognizable voice.** Work that could only be yours.",
            "**Evidence you will keep producing.** A gallery is investing in your next five years.",
            "**Professionalism**: good images, accurate details, and replies that arrive on time.",
            "**Some track record**, whether that is group shows, sales, press or a following.",
          ],
        },
      ],
    },
    {
      id: "find-the-right-galleries",
      heading: "Step 1: Find galleries that fit",
      blocks: [
        {
          type: "p",
          text: "Make a list of galleries whose artists you would sit comfortably beside, in medium, style, price and career stage. Visit in person if you can. Go to openings, look at the prices, and notice who they have taken on recently.",
        },
        {
          type: "p",
          text: "Galleries for emerging artists exist in most cities, and they are a better target than the best-known name in town. To find art galleries accepting submissions near you, check each gallery's website for a submissions page, look at regional arts council listings, and watch for juried group shows, which are open by design.",
        },
      ],
    },
    {
      id: "prepare-your-submission",
      heading: "Step 2: Prepare your submission",
      blocks: [
        {
          type: "p",
          text: "Most art gallery submissions ask for the same materials. Have them ready as a single PDF or a simple web page:",
        },
        {
          type: "ul",
          items: [
            "**10 to 15 images** of recent work, each with title, year, medium, dimensions and price.",
            "**An artist statement** of 150 to 200 words. See [artist statement examples](/guides/artist-statement-examples).",
            "**A short bio** and a one-page CV of exhibitions, education and awards.",
            "**Links** to your website or profile and your social accounts.",
          ],
        },
      ],
    },
    {
      id: "how-to-approach-a-gallery",
      heading: "Step 3: How to approach a gallery",
      blocks: [
        {
          type: "p",
          text: "If the gallery publishes guidelines, follow them to the letter: the format, the number of images, the time of year. Ignoring them is the most common reason a submission goes unread.",
        },
        {
          type: "p",
          text: "If it says it does not accept submissions, believe it, and play a longer game. Go to its openings. Get to know its artists. Follow and engage with the gallery honestly. Many artists are taken on because someone the gallerist trusts mentioned their name.",
        },
        {
          type: "p",
          text: "When you do write, keep it to a few sentences: who you are, why this gallery in particular, and a link to the work. Address a named person.",
        },
        {
          type: "callout",
          title: "Do not walk in with paintings",
          text: "Turning up unannounced with a portfolio puts a gallerist on the spot in front of their clients. Email, or ask at a quiet moment whether they review work and how.",
        },
      ],
    },
    {
      id: "gallery-representation",
      heading: "What gallery representation involves",
      blocks: [
        {
          type: "p",
          text: "Galleries rarely buy work outright. If you are asking how to sell art to galleries, the answer in most cases is consignment: the gallery shows the work, and when it sells, it keeps a commission, commonly around half. Representation means an ongoing version of that relationship, often with a solo show every year or two.",
        },
        {
          type: "p",
          text: "Before you agree, get the terms in writing:",
        },
        {
          type: "ul",
          items: [
            "The commission, and who pays for framing, shipping, photography and promotion.",
            "Whether the arrangement is exclusive, and over what area.",
            "How prices are set, and whether the gallery may discount.",
            "How soon you are paid after a sale.",
            "Insurance while the work is in the gallery's care.",
            "How either of you can end it, and how quickly unsold work is returned.",
          ],
        },
        {
          type: "p",
          text: "Be wary of any gallery that asks you to pay to exhibit. A gallery that earns from artists' fees has less reason to sell their work.",
        },
      ],
    },
    {
      id: "other-ways-in",
      heading: "Other ways in",
      blocks: [
        {
          type: "p",
          text: "A cold submission is not the only answer to how to get art in a gallery. These routes build the record that makes a gallery say yes:",
        },
        {
          type: "ul",
          items: [
            "**Juried and group shows.** Easier to enter, and they build the CV galleries want to see. See how to judge an [open call for artists](/open-call-for-artists).",
            "**Artist-run spaces and co-operatives**, where members share the costs and the decisions.",
            "**Art fairs, markets and open studios**, which put you in front of buyers and sometimes gallerists. See [where to sell art near you](/guides/sell-art-near-me).",
            "**Selling directly online.** A record of real sales is one of the strongest things you can show a gallery.",
          ],
        },
        {
          type: "p",
          text: `That last one is why Artiq exists. Emerging artists should not have to wait for a gatekeeper to be seen. You can [sell art online](/sell-art-online) in a feed collectors scroll, keep building your body of work, and pay a ${PLATFORM_FEE_PERCENT}% commission instead of a gallery split while you do.`,
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I get my art in a gallery with no experience?",
      a: "Start with juried group shows, open calls, co-operatives and local exhibitions to build a record. Approach small galleries that show emerging artists, with a consistent body of work and a tidy submission.",
    },
    {
      q: "How do I find art galleries accepting submissions near me?",
      a: "Look for a submissions page on each gallery's website, check arts council and artist association listings, and search for open calls and juried shows in your region. Only submit to galleries whose program suits your work.",
    },
    {
      q: "Do galleries buy art from artists?",
      a: "Rarely. Most take work on consignment and pay the artist after it sells, keeping a commission that is commonly around half of the sale price.",
    },
    {
      q: "What is gallery representation?",
      a: "An ongoing agreement in which a gallery shows, promotes and sells an artist's work in return for a commission on sales. It may be exclusive within a city or region.",
    },
    {
      q: "Do I need a gallery to sell my art?",
      a: "No. Many artists sell through online marketplaces, fairs, commissions and their own sites, with or without a gallery. Galleries add credibility and access to established collectors, at a cost.",
    },
  ],
  related: [
    "/guides/artist-statement-examples",
    "/open-call-for-artists",
    "/guides/sell-art-near-me",
  ],
  updated: "2026-12-30",
};

export default page;
