import type { ContentPage } from "@/content/types";

const page: ContentPage = {
  kind: "landing",
  path: "/certificate-of-authenticity-template",
  label: "Free certificate template",
  tag: "Free tool",
  blurb: "A free, printable certificate of authenticity for art. Fill it in and print or save as PDF.",
  title: "Certificate of Authenticity for Art: Free Template | Artiq",
  description:
    "Free certificate of authenticity for art template. Fill in the title, medium, size and edition, then print or save it as a PDF. No sign-up needed.",
  h1: "Certificate of authenticity for art: free template",
  lede: "A certificate of authenticity tells a collector exactly what they bought and that it came from you. Fill in this art certificate of authenticity template, print it, and sign it by hand. It is free and there is nothing to sign up for.",
  sections: [
    {
      id: "template",
      heading: "Fill in your certificate",
      wide: true,
      blocks: [
        {
          type: "p",
          text: "Type your details and the preview updates as you go. When you print, only the certificate appears on the page.",
        },
        { type: "widget", widget: "certificate-builder" },
      ],
    },
    {
      id: "what-to-include",
      heading: "What a certificate of authenticity for art should include",
      blocks: [
        {
          type: "ul",
          items: [
            "**The artist's name**, as you sign your work.",
            "**The title**, or “Untitled” with a short description if it has none.",
            "**The year** the work was completed.",
            "**The medium and materials**, specific enough to identify it: “oil on linen”, not “painting”.",
            "**The exact dimensions**, and whether they include the frame.",
            "**Edition details** for prints: the number of this print and the size of the edition, for example 3/25.",
            "**A statement of authenticity** in plain words.",
            "**Your handwritten signature and the date.**",
          ],
        },
        {
          type: "p",
          text: "A small photo of the work and a certificate number that matches your own records make the certificate harder to misuse and easier to verify later.",
        },
      ],
    },
    {
      id: "how-to-use",
      heading: "How to use the certificate",
      blocks: [
        {
          type: "ol",
          items: [
            "Print it on heavy, acid-free paper so it lasts as long as the work.",
            "Sign and date it by hand, in ink.",
            "Keep a copy or a record of the certificate number, the work and the buyer.",
            "Send it with the artwork in a sleeve or envelope. Do not glue or tape it to the piece.",
          ],
        },
        {
          type: "p",
          text: "Issue one certificate per work, and never issue a second one for the same piece unless the first is returned to you.",
        },
      ],
    },
    {
      id: "when-you-need-one",
      heading: "When you need one",
      blocks: [
        {
          type: "p",
          text: "For originals, a certificate is a professional touch that many collectors appreciate, and it becomes part of the work's provenance if it is ever resold or insured. For limited-edition prints and photographs it matters more, because the certificate is the record of which print this is and how many exist.",
        },
        {
          type: "p",
          text: "Selling editions? See [sell art prints](/sell-art-prints) and [sell photography](/sell-photography). Ready to list the work itself? Here is how to [sell art online](/sell-art-online) with Artiq.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can I make my own certificate of authenticity for my art?",
      a: "Yes. The artist is the best possible source for one. What makes it credible is accurate detail that matches the work, your handwritten signature, and your own records to back it up.",
    },
    {
      q: "Is a certificate of authenticity legally required?",
      a: "Usually not for original works. Some places have disclosure rules for limited-edition prints and other multiples, so check what applies where you sell.",
    },
    {
      q: "Do prints need a certificate of authenticity?",
      a: "Limited-edition prints should have one, stating the print's number and the edition size. For open-edition prints it is optional.",
    },
    {
      q: "Is this certificate of authenticity template really free?",
      a: "Yes. There is no sign-up and no watermark, and what you type stays in your browser.",
    },
  ],
  related: ["/sell-art-prints", "/sell-art-online", "/guides/how-to-ship-art"],
  updated: "2026-12-30",
};

export default page;
