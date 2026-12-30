import abstractPainting from "@/assets/artwork-1.jpg";
import type { ContentPage } from "@/content/types";
import { PLATFORM_FEE_PERCENT } from "@/lib/fees";

const page: ContentPage = {
  kind: "landing",
  path: "/open-call-for-artists",
  label: "Open call for artists",
  tag: "For artists",
  blurb: "Artiq's standing call for artists, plus how to judge any open call before you apply.",
  title: "Open Call for Artists: Show and Sell on Artiq",
  description:
    "Artiq has a standing open call for artists. No deadline: download the app, create your artist profile and put your work in front of collectors.",
  h1: "Open call for artists",
  lede: "Artiq was built so overlooked artists get seen, so our call for artists never closes. If you make original work and want collectors to find it, this is your invitation.",
  image: { src: abstractPainting, alt: "Abstract palette-knife painting in orange and deep blue" },
  highlights: [
    {
      title: "Always open",
      text: "There is no deadline and no theme to fit. Join when your work is ready.",
    },
    {
      title: "Built for emerging artists",
      text: "Work appears in a full-screen discovery feed designed to give new artists fair exposure.",
    },
    {
      title: `${PLATFORM_FEE_PERCENT}% when you sell`,
      text: `The app is free to download. Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales.`,
    },
  ],
  sections: [
    {
      id: "who-its-for",
      heading: "Who this call is for",
      blocks: [
        {
          type: "ul",
          items: [
            "Artists aged 18 or over, working in painting, drawing, photography, digital art, sculpture and more.",
            "Emerging artists without gallery representation, and established ones who want a direct line to collectors.",
            "People selling originals, prints, or both. Each listing is labeled Original or Print.",
          ],
        },
        {
          type: "p",
          text: "You keep the copyright in everything you upload, you set your own prices, and you can sell at a fixed price or by auction.",
        },
      ],
    },
    {
      id: "how-to-answer",
      heading: "How to answer the call",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Download Artiq",
              text: "[Get the app](/download) and create your artist profile.",
            },
            {
              title: "Introduce yourself",
              text: "Add a short bio and a profile image. If you need help with the words, see these [artist statement and bio examples](/guides/artist-statement-examples).",
            },
            {
              title: "Upload your strongest work",
              text: "Start with three to five pieces that belong together. Good photos matter more than anything else you do here.",
            },
            {
              title: "Price it and publish",
              text: "Set a price or an auction and a shipping cost for each piece. The [pricing guide](/guides/how-to-price-art) can help.",
            },
          ],
        },
      ],
    },
    {
      id: "judging-open-calls",
      heading: "How to judge any open call for artists",
      blocks: [
        {
          type: "p",
          text: "An open call is a public invitation to submit work, run by a gallery, a magazine, a residency, a festival or a public art program. Some launch careers. Others exist mainly to collect entry fees. Before you apply to any call for artists, find out:",
        },
        {
          type: "ul",
          items: [
            "**Who is behind it**, and what happened to the artists selected in previous years.",
            "**What the entry fee pays for.** A modest fee toward jurors and administration is normal. A large one with vague benefits is not.",
            "**What selected artists actually receive**: an exhibition, a fee, a prize, publication, or only “exposure”.",
            "**What rights you are granting.** Permission to reproduce your image to promote the show is reasonable. Handing over copyright is not.",
            "**Who pays for shipping and insurance**, and what commission is taken if the work sells.",
            "**The format and deadline**, down to image sizes and file names. Many entries are rejected for ignoring them.",
          ],
        },
      ],
    },
    {
      id: "calls-near-you",
      heading: "Finding a call for artists near you",
      blocks: [
        {
          type: "p",
          text: "Local calls are less competitive than national ones and easier to deliver work to. Look at your city or regional arts council, nearby galleries and artist-run spaces, libraries and community centers, art schools, and public art programs, and sign up for their newsletters so the calls come to you.",
        },
        {
          type: "p",
          text: "Keep a submission pack ready so you can apply in an afternoon: ten to fifteen good images with titles, sizes and mediums, an artist statement, a short bio, a CV and a price list. The same material will fill out your Artiq profile.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What is an open call for artists?",
      a: "A public invitation for artists to submit work for an exhibition, publication, residency, commission or platform. Anyone who meets the criteria can apply, and submissions are usually reviewed by a juror or panel.",
    },
    {
      q: "Is there a deadline for Artiq's open call?",
      a: "No. Artists can join at any time by downloading the app and creating an artist profile.",
    },
    {
      q: "What does it cost to join?",
      a: `The app is free to download, and Artiq's commission is ${PLATFORM_FEE_PERCENT}% of completed sales.`,
    },
    {
      q: "How do I find a call for artists near me?",
      a: "Check your local arts council, galleries, libraries, art schools and public art programs, and subscribe to their mailing lists. Artist-run groups on social media often share local calls too.",
    },
    {
      q: "Should I pay to enter an open call?",
      a: "Sometimes. A small entry fee for a respected juried show can be worth it. Be cautious when the fee is high, the benefits are vague, or every applicant seems to be accepted.",
    },
  ],
  related: ["/sell-art-online", "/guides/artist-statement-examples", "/guides/how-to-get-your-art-in-a-gallery"],
  updated: "2026-12-30",
};

export default page;
