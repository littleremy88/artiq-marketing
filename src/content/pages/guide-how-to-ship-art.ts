import type { ContentPage } from "@/content/types";

const page: ContentPage = {
  kind: "guide",
  path: "/guides/how-to-ship-art",
  label: "How to ship art",
  blurb: "How to pack and ship paintings, works on paper and framed pieces so they arrive intact.",
  title: "How to Ship Art: Pack and Ship Paintings Safely | Artiq",
  description:
    "How to ship art safely. Step-by-step instructions to pack a painting for shipping, plus how to ship canvas paintings, framed work and prints.",
  h1: "How to ship art and paintings safely",
  lede: "A sale is not finished until the work is on the buyer's wall in one piece. Packing well costs a little time and a few dollars in materials. Packing badly costs the artwork. Here is how to ship paintings, works on paper and framed pieces so they arrive as they left.",
  takeaways: [
    "Nothing should touch the painted surface except glassine or acid-free paper.",
    "Protect the corners, make the package rigid, and leave at least two inches of padding on every side.",
    "The piece should not move inside the box when you shake it.",
    "Ship with tracking, insure anything valuable, and photograph the work and the packing before you seal it.",
  ],
  sections: [
    {
      id: "materials",
      heading: "What you need",
      blocks: [
        {
          type: "ul",
          items: [
            "**Glassine or acid-free tissue** to cover the surface of the work.",
            "**Cardboard corner protectors**, bought or cut from scrap.",
            "**Rigid boards**: foam board or double-wall cardboard, cut slightly larger than the piece.",
            "**Bubble wrap** and, for the outer layer, plastic wrap or a poly bag to keep out moisture.",
            "**A sturdy box** at least two inches larger than the wrapped work on every side, or a purpose-made art box.",
            "**Filler**: crumpled kraft paper or foam. Avoid loose packing peanuts, which settle in transit.",
            "**Strong packing tape** and “Fragile” labels.",
          ],
        },
      ],
    },
    {
      id: "how-to-pack-a-painting",
      heading: "How to pack a painting for shipping",
      blocks: [
        {
          type: "p",
          text: "These steps work for a stretched canvas or a painted panel.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Make sure it is fully dry",
              text: "Acrylics dry within days. Oils can take weeks or months to cure, even when the surface feels dry. Wrapping a soft painting will mark it.",
            },
            {
              title: "Cover the surface",
              text: "Lay glassine over the face of the painting and tape it to the back of the stretcher, never to the front. Do not put bubble wrap directly on paint. It can leave a pattern of dots.",
            },
            {
              title: "Protect the corners",
              text: "Fit a cardboard corner protector to each corner. Corners take most of the knocks.",
            },
            {
              title: "Make it rigid",
              text: "Place a board on the front and another on the back, and tape them together around the painting. The boards stop anything pressing into the canvas.",
            },
            {
              title: "Wrap it",
              text: "Wrap the whole sandwich in two layers of bubble wrap, then seal it in plastic to keep water out.",
            },
            {
              title: "Box it with padding on every side",
              text: "Put two inches of filler in the bottom of the box, set the painting in, and fill the sides and top. Close the box and shake it gently. If anything moves, add more.",
            },
            {
              title: "Seal and label",
              text: "Tape every seam, add “Fragile” labels, and put a copy of the address inside the box in case the label is damaged.",
            },
          ],
        },
      ],
    },
    {
      id: "how-to-ship-canvas-paintings",
      heading: "How to ship canvas paintings: stretched or rolled?",
      blocks: [
        {
          type: "p",
          text: "A stretched canvas arrives ready to hang, and for small and medium paintings it is usually the right choice. Large canvases are expensive to send that way, because carriers charge by the size of the box as well as its weight.",
        },
        {
          type: "p",
          text: "The alternative is to take the canvas off its stretcher bars and roll it. This is much cheaper for big work, but the buyer has to pay a framer to restretch it, and thick or brittle paint can crack. If you roll a canvas:",
        },
        {
          type: "ul",
          items: [
            "Only roll paintings that are fully cured and not heavily textured.",
            "Cover the face with glassine and roll it with the paint facing **outward**, around a wide tube, so the paint stretches slightly instead of compressing.",
            "Slide the roll into a larger, heavy-walled tube and pad both ends.",
            "Tell the buyer before they purchase that the painting ships rolled.",
          ],
        },
      ],
    },
    {
      id: "framed-work-and-glass",
      heading: "How to ship framed art and glass",
      blocks: [
        {
          type: "ul",
          items: [
            "Where you can, frame with acrylic glazing instead of glass. It is lighter and does not shatter.",
            "If the frame has glass, cover the glass with low-tack tape in a grid, so that if it breaks the pieces stay in place and away from the artwork.",
            "Protect the frame's corners, wrap it, and double-box it: a padded inner box inside a larger outer box with two inches of filler between them.",
          ],
        },
      ],
    },
    {
      id: "works-on-paper",
      heading: "How to ship drawings, prints and photographs",
      blocks: [
        {
          type: "p",
          text: "Small works on paper travel best flat. Put the piece in a clear sleeve or wrap it in glassine, sandwich it between two rigid boards that are larger than the paper, tape the boards together, and send it in a rigid mailer marked “Do not bend”.",
        },
        {
          type: "p",
          text: "Larger prints can be rolled loosely with a sheet of tissue over the image, and sent in a strong tube with capped, padded ends. Never roll pastel or charcoal drawings. Send them flat, with glassine taped over the surface so nothing slides across it.",
        },
      ],
    },
    {
      id: "carriers-cost-insurance",
      heading: "Carriers, cost and insurance",
      blocks: [
        {
          type: "ul",
          items: [
            "**Measure and weigh the packed box** before you set a shipping price. Cost depends on size as much as weight, and large boxes attract surcharges.",
            "**Compare carriers** for your size and destination. The cheapest for a small flat parcel is rarely the cheapest for a large box.",
            "**Always use tracking**, and require a signature for valuable work.",
            "**Insure for the sale price.** Check what the carrier's cover excludes. Some limit or exclude artwork, and a separate shipping insurer may be needed.",
            "**Photograph the work, each stage of packing and the sealed box.** You will need them if you ever make a claim.",
            "**For very large or very valuable pieces**, use a wooden crate or a specialist art shipper.",
            "**For international orders**, complete the customs form accurately and tell the buyer that import duties or taxes may be charged on delivery.",
          ],
        },
        {
          type: "p",
          text: "On Artiq you set the shipping cost on each work, and collectors see it before they buy. Work out your real packed size and cost first, so a sale never turns into a loss. Here is how to [sell art online](/sell-art-online) with Artiq.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What is the safest way to ship a painting?",
      a: "Cover the surface with glassine, protect the corners, sandwich the painting between rigid boards, wrap it in bubble wrap and plastic, and box it with at least two inches of padding on every side. Ship it tracked and insured.",
    },
    {
      q: "Can I put bubble wrap directly on a painting?",
      a: "No. Bubble wrap can stick to paint or varnish and leave marks. Put glassine or acid-free paper against the surface first, then bubble wrap over that.",
    },
    {
      q: "How much does it cost to ship a painting?",
      a: "It depends on the packed size, the weight, the distance and the service. Measure and weigh the packed box and get quotes before you list the piece, because large boxes can cost far more than their weight suggests.",
    },
    {
      q: "How do I ship a large canvas painting?",
      a: "Either in an oversized art box or crate, which is costly, or removed from its stretcher and rolled paint side out in a wide, heavy tube. Agree with the buyer first if you plan to roll it.",
    },
    {
      q: "Who pays for shipping, the artist or the buyer?",
      a: "Usually the buyer, either as a separate charge or built into the price. Whichever you choose, make the cost clear before purchase.",
    },
  ],
  related: ["/sell-paintings", "/certificate-of-authenticity-template", "/guides/how-to-sell-art-online"],
  updated: "2026-12-30",
};

export default page;
