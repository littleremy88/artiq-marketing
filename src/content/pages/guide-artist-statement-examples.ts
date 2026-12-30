import type { ContentPage } from "@/content/types";

const page: ContentPage = {
  kind: "guide",
  path: "/guides/artist-statement-examples",
  label: "Artist statement examples",
  blurb: "Artist statement and artist bio examples to learn from, with fill-in templates for both.",
  title: "Artist Statement Examples, Template & Bio Tips | Artiq",
  description:
    "Artist statement examples for painters, photographers and more, plus an artist statement template, artist bio examples and an artist bio template.",
  h1: "Artist statement examples, with a template",
  lede: "An artist statement explains your work to someone who is not standing next to you. A good one is short, specific and sounds like a person. Below are artist statement examples in different media, a template to write your own, and the same for your artist bio.",
  takeaways: [
    "An artist statement is about the work, in the first person. An artist bio is about you, in the third person.",
    "Aim for 100 to 200 words. Three short paragraphs at most.",
    "Say what you make, how you make it, and why, in words a friend would understand.",
    "Read it aloud. If you would not say it, do not write it.",
  ],
  sections: [
    {
      id: "what-is-an-artist-statement",
      heading: "What an artist statement is for",
      blocks: [
        {
          type: "p",
          text: "Galleries, open calls, grant applications and online profiles all ask for an artist statement. Its job is to give a viewer a way in: what they are looking at, how it was made, and what you care about. It is not a CV, a biography or an essay on art theory.",
        },
        {
          type: "p",
          text: "Most artists keep two versions: a short statement of two or three sentences for profiles and labels, and a fuller one of 100 to 200 words for applications.",
        },
      ],
    },
    {
      id: "artist-statement-examples",
      heading: "Artist statement examples",
      blocks: [
        {
          type: "p",
          text: "These examples were written for this guide to show the structure. Use them as a pattern, and replace every detail with your own.",
        },
        {
          type: "example",
          label: "Painter",
          text: "I paint the edges of towns: car parks at dusk, the backs of shops, fields with a single pylon. These are places people pass through without looking, and I want to slow that down. I work in oil on small panels, building thin layers over weeks so the light seems to come from inside the paint. Each painting begins with a walk and a quick sketch made on the spot. I am interested in how an ordinary place can hold a feeling you cannot quite name.",
        },
        {
          type: "example",
          label: "Abstract painter",
          text: "My paintings start with color, not with an image. I lay down large fields of acrylic, scrape them back, and paint over what is left, so every canvas carries the history of its own making. I think of them as weather: something that builds, shifts and clears. I want a viewer to stand in front of one and feel their breathing change.",
        },
        {
          type: "example",
          label: "Photographer",
          text: "I photograph my grandmother's village in the last years before its school closes. I use a medium-format film camera, which is slow and forces me to ask before I take a picture. The series is about what a place keeps when its young people leave: the handwriting on a shop sign, a bus timetable nobody has updated. These are portraits of a community, including the pictures with no people in them.",
        },
        {
          type: "example",
          label: "Illustrator and drawing",
          text: "I draw in ink, directly, with no pencil underneath. If a line goes wrong it stays, and the drawing has to find a way around it. My subjects are small domestic scenes: a sink full of dishes, a cat on a radiator, someone asleep on a train. I am trying to give everyday moments the attention we usually save for important ones.",
        },
        {
          type: "example",
          label: "Digital artist",
          text: "I build imaginary architecture from scans of real materials: concrete, rust, pressed flowers. Working digitally lets me combine textures that could never share a wall, and I print each piece in a small signed edition on cotton paper so it exists as an object, not only a file. The work asks what a building would look like if it were grown rather than built.",
        },
        {
          type: "example",
          label: "Short version, for a profile",
          text: "I make small oil paintings of overlooked places at the edges of towns, built up in thin layers so the light seems to come from within.",
        },
      ],
    },
    {
      id: "artist-statement-template",
      heading: "Artist statement template",
      blocks: [
        {
          type: "p",
          text: "Answer four questions in plain sentences, then cut anything you would not say out loud.",
        },
        {
          type: "ol",
          items: [
            "**What do you make?** “I make [medium and form] about [subject or theme].”",
            "**How do you make it?** “I work with [materials or process], which lets me [what the process does for the work].”",
            "**Why this?** “I am drawn to [subject] because [a specific reason from your life or way of seeing].”",
            "**What should a viewer take away?** “I want people to [notice, feel or question something].”",
          ],
        },
        {
          type: "callout",
          title: "Fill-in version",
          text: "I make [medium] about [subject]. I work with [materials or process], [one detail about how]. I am drawn to this because [reason]. I want a viewer to [response].",
        },
      ],
    },
    {
      id: "writing-tips",
      heading: "How to write a better artist statement",
      blocks: [
        {
          type: "ul",
          items: [
            "**Be specific.** “Car parks at dusk” is better than “liminal urban spaces”.",
            "**Write in the first person and the present tense.** “I paint”, not “the artist explores”.",
            "**Skip the jargon.** If a word would need explaining at a dinner table, replace it.",
            "**Leave out your life story.** That belongs in the bio.",
            "**Do not tell people what to feel.** Say what you were after and let them meet you there.",
            "**Update it** whenever the work changes. A statement describes what you make now.",
          ],
        },
      ],
    },
    {
      id: "artist-bio",
      heading: "Artist bio: how it differs from a statement",
      blocks: [
        {
          type: "table",
          head: ["", "Artist statement", "Artist bio"],
          rows: [
            ["About", "The work", "You"],
            ["Voice", "First person: “I paint…”", "Third person: “Maya Chen is…”"],
            ["Covers", "What, how and why", "Where you are based, training, exhibitions, achievements"],
            ["Length", "100 to 200 words", "50 to 150 words"],
          ],
        },
      ],
    },
    {
      id: "artist-bio-examples",
      heading: "Artist bio examples",
      blocks: [
        {
          type: "p",
          text: "Like the statements above, these are illustrations written for this guide.",
        },
        {
          type: "example",
          label: "Emerging artist, no exhibitions yet",
          text: "Maya Chen is a painter based in Leeds. She makes small oil paintings of overlooked places at the edges of towns. Self-taught, she began painting in 2021 after a decade working as a nurse, and her work is informed by long walks made after night shifts. Her paintings are held in private collections in the UK and Ireland.",
        },
        {
          type: "example",
          label: "Artist with a track record",
          text: "Daniel Okafor is a photographer living in Lagos and Berlin. He studied photography in Lagos and has shown in group exhibitions in both cities, with a first solo show in 2025. His long-term series on rural schools has appeared in print and online publications. He works on medium-format film and prints his own editions.",
        },
      ],
    },
    {
      id: "artist-bio-template",
      heading: "Artist bio template",
      blocks: [
        {
          type: "callout",
          title: "Fill-in version",
          text: "[Name] is a [painter, photographer, illustrator] based in [place]. [He, she or they] [makes what, in one line]. [Training or how you came to art]. [One or two highlights: exhibitions, awards, publications, collections, or what drives the work if you have none yet]. [Optional: where the work can be seen or bought].",
        },
        {
          type: "p",
          text: "If you do not have exhibitions to list, do not pad. Say what you make, where you are, how you came to it, and where people can see the work. That is a complete bio.",
        },
      ],
    },
    {
      id: "where-to-use-them",
      heading: "Where to use your statement and bio",
      blocks: [
        {
          type: "ul",
          items: [
            "Your online profiles, including your artist profile on Artiq. Use the short versions.",
            "Gallery submissions. See [how to get your art in a gallery](/guides/how-to-get-your-art-in-a-gallery).",
            "Applications to an [open call for artists](/open-call-for-artists), a grant or a residency.",
            "The wall text or handout at a show, and the “About” page of your website.",
          ],
        },
        {
          type: "p",
          text: "Once the words are ready, put them next to the work. Here is how to [sell art online](/sell-art-online) with Artiq.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What is a good artist statement example?",
      a: "One that says in plain language what the artist makes, how, and why, in under 200 words. For example: “I paint the edges of towns: car parks at dusk, the backs of shops. I work in oil on small panels, building thin layers so the light seems to come from inside the paint.”",
    },
    {
      q: "How long should an artist statement be?",
      a: "Between 100 and 200 words for a full statement, and two or three sentences for a short version. Follow any word limit in an application exactly.",
    },
    {
      q: "What is the difference between an artist statement and an artist bio?",
      a: "A statement is about the work and is written in the first person. A bio is about the artist, including background, training and achievements, and is written in the third person.",
    },
    {
      q: "How do I write an artist bio with no experience?",
      a: "Say who you are, where you are based, what you make and how you came to make it. You do not need exhibitions or awards to have a complete, honest bio.",
    },
    {
      q: "Should an artist statement be in the first person?",
      a: "Yes, in most cases. “I” is clearer and more direct than “the artist”. Some institutions ask for the third person, in which case follow their format.",
    },
  ],
  related: [
    "/guides/how-to-get-your-art-in-a-gallery",
    "/open-call-for-artists",
    "/guides/how-to-market-your-art",
  ],
  updated: "2026-12-30",
};

export default page;
