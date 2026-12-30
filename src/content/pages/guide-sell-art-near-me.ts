import type { ContentPage } from "@/content/types";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "guide",
  path: "/guides/sell-art-near-me",
  label: "Sell art near you",
  blurb: "Nine local places to sell art, how consignment works, and how to do well at a fair.",
  title: "Where to Sell Art Near Me: 9 Local Options | Artiq",
  description:
    "Where to sell art near me: nine local options, from galleries and art consignment to craft fairs and cafés, plus how to find art buyers near you.",
  h1: "Where to sell art near me: 9 local options",
  lede: "Searching “where can I sell my art near me” usually turns up a map of galleries and not much else. There are more places to sell art near you than that, and most of them are easier to get into. Here is where to look and how each one works.",
  takeaways: [
    "Local selling works because people can see the real thing and meet the person who made it.",
    "Consignment shops, cafés and markets are easier to get into than galleries, and a good way to start.",
    "Get every consignment arrangement in writing: the split, the length of time, and who covers damage.",
    "List the same work online so people you meet locally can buy later.",
  ],
  sections: [
    {
      id: "places-to-sell-art-near-you",
      heading: "9 places to sell art near you",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Commercial galleries",
              text: "The most visible option and the hardest to enter. Galleries choose artists carefully and commonly keep around half of each sale. See [how to get your art in a gallery](/guides/how-to-get-your-art-in-a-gallery).",
            },
            {
              title: "Consignment shops and art consignment galleries",
              text: "They display your work and pay you when it sells. Home decor shops, framers and gift shops often take local art this way.",
            },
            {
              title: "Art fairs and craft fairs",
              text: "You rent a booth and sell directly for a day or a weekend. Good for meeting buyers and for work under a few hundred dollars.",
            },
            {
              title: "Farmers' markets and makers' markets",
              text: "Lower booth fees and a regular crowd. Small originals, prints and cards do best.",
            },
            {
              title: "Cafés, restaurants and shops",
              text: "Many hang local art on rotation, usually for a small commission or none. Ask the owner, bring images, and label every piece with a price and how to buy.",
            },
            {
              title: "Open studios and studio sales",
              text: "Invite people into your workspace, on your own or as part of a neighborhood open-studio event. Buyers love seeing where work is made.",
            },
            {
              title: "Artist co-operatives",
              text: "Members share the rent and the hours of a gallery space and keep most of their sales. You trade a lower commission for time behind the desk.",
            },
            {
              title: "Interior designers, home stagers and local businesses",
              text: "They buy or rent art for clients, offices, hotels and show homes. A short, polite email with a link to your work is enough to start.",
            },
            {
              title: "Local online groups",
              text: "Neighborhood groups and local marketplace listings reach people who can collect in person, which is especially useful for large pieces that are costly to ship.",
            },
          ],
        },
      ],
    },
    {
      id: "art-consignment",
      heading: "How art consignment near you works",
      blocks: [
        {
          type: "p",
          text: "Search for “art consignment near me” and you will find shops and galleries that take work on these terms. On consignment, the shop or gallery does not buy your work. It displays it, and when a piece sells it keeps an agreed share and pays you the rest. Nothing sells, nobody pays. Before you hand anything over, agree these points in writing:",
        },
        {
          type: "ul",
          items: [
            "**The split**, and whether it is calculated before or after any discount.",
            "**The retail price** of each piece, and who may change it.",
            "**How long** the work stays, and how either side ends the arrangement.",
            "**When you are paid** after a sale.",
            "**Who is responsible** if a piece is damaged, lost or stolen while it is there.",
            "**An inventory list** of every piece delivered, signed by both of you.",
          ],
        },
      ],
    },
    {
      id: "selling-art-at-craft-fairs",
      heading: "Selling art at craft fairs and art fairs",
      blocks: [
        {
          type: "p",
          text: "A fair is the fastest way to learn what people respond to, because you watch it happen. To make the day pay:",
        },
        {
          type: "ul",
          items: [
            "**Visit first.** Go as a customer and check that the crowd buys art at your prices before you pay for a booth.",
            "**Bring a range.** A few larger originals draw people in. Small works, prints and cards are what most of them carry home.",
            "**Price everything visibly.** People rarely ask, and walk away instead.",
            "**Take cards and phone payments.** Cash-only loses sales.",
            "**Collect emails** and hand out a card or a code that links to your work online.",
            "**Count all the costs**: booth fee, travel, display, packaging and your time.",
          ],
        },
      ],
    },
    {
      id: "art-buyers-near-you",
      heading: "Finding art buyers near you",
      blocks: [
        {
          type: "p",
          text: "Local art buyers are rarely people who call themselves collectors. They are new homeowners, people redecorating, businesses fitting out an office, and neighbors who would like something by an artist they have met. You find them by being visible where they already are: markets, open studios, local events, and the walls of places they visit every week.",
        },
        {
          type: "p",
          text: "Be careful with anyone who contacts you offering to buy work unseen and pay by an unusual method, or who asks you to refund an overpayment. Take payment through a platform or card reader, and hand over the work only when the money has arrived.",
        },
      ],
    },
    {
      id: "local-and-online",
      heading: "How to sell art locally and online at once",
      blocks: [
        {
          type: "p",
          text: "Knowing how to sell your art locally is half of it. The other half is being easy to find afterwards. Someone who sees your painting in a café may not be ready to buy that day, but they will look you up. If your work is listed online with prices, they can buy when they are.",
        },
        {
          type: "p",
          text: `Artiq is one way to do that. Your pieces appear in a feed collectors scroll, buyers can message you, and the commission is ${PLATFORM_FEE_PERCENT}% of completed sales. Keep prices the same in person and online, and take an original down as soon as it sells. Here is how to [sell art online](/sell-art-online) with Artiq.`,
        },
      ],
    },
  ],
  faq: [
    {
      q: "Where can I sell my art near me?",
      a: "Try consignment shops, cafés and restaurants, art and craft fairs, farmers' markets, open studios, artist co-operatives and local galleries. Local online groups work well for large pieces that buyers can collect.",
    },
    {
      q: "Where can I sell paintings near me?",
      a: "Galleries, consignment shops, framers and home decor shops are the most likely to take paintings. Art fairs and open studios let you sell paintings directly without sharing the sale.",
    },
    {
      q: "What are the easiest places to sell art near me as a beginner?",
      a: "A market stall or a café wall, which have few barriers. Bring a small, consistent selection with clear prices, and have a way for people to find you online afterwards.",
    },
    {
      q: "Is art consignment worth it?",
      a: "It can be, if the shop has the right customers and the terms are fair. You give up a share of each sale in exchange for display space and someone selling on your behalf. Always get the agreement in writing.",
    },
  ],
  related: [
    "/guides/how-to-get-your-art-in-a-gallery",
    "/guides/where-to-sell-art",
    "/sell-paintings",
  ],
  updated: "2026-12-30",
};

export default page;
