import type { Project } from "@/types/project";

const mediaPath = "/images/projects/trove";
const cover = `${mediaPath}/trove-cover.jpg`;
const skills = [
  "Python",
  "SQLite FTS5",
  "Ollama",
  "EmbeddingGemma",
  "Qwen 3",
  "Hybrid retrieval",
  "Retrieval evaluation",
  "Self-hosting"
];

export const trove: Project = {
  id: "trove",
  slug: "trove",
  title: "Trove",
  subtitle: "A private library of everything I save from Instagram and X, searchable with local AI.",
  oneLiner:
    "A private library of the posts I save from Instagram and X, with categorization, search and AI highlights running on a local model on my desk.",
  summary:
    "Trove turns saved social posts into searchable notes. Capture happens in the cloud through Muse, and everything after that runs locally on a mini PC: a small Qwen model sorts notes into topics, local embeddings power hybrid search, and AI highlights quote the saved text word for word.",
  section: "work",
  visibility: "public",
  entryType: "project",
  projectTypeLine: "Personal Product • Local AI",
  role: "Solo designer and developer",
  meta: {
    org: "Personal project",
    teamType: "solo",
    year: "2026",
    sortDate: "2026-11-20",
    dateRange: "Nov 2026 – Present"
  },
  detailMetadata: {
    role: "Solo designer and developer",
    team: "Independent",
    timeline: "November 2026 to present",
    skills
  },
  categories: ["AI Systems", "Engineering", "Data"],
  tech: skills,
  tags: ["Local AI", "RAG", "Search", "Personal knowledge"],
  featured: false,
  homeOrder: 5,
  priority: 7,
  cardSize: "md",
  status: "Live",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "AI",
  thumbnail: cover,
  coverImage: cover,
  video: {
    src: "/videos/trove/notes-reader.mp4",
    poster: "/videos/trove/notes-reader-poster.jpg",
    title: "Searching Trove and opening a note in the reader, with sample notes",
    natural: true
  },
  heroCaption: "Searching the library and reading a note.",
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Trove is my private library of the reels, posts and carousels I save from Instagram and the posts I like on X. Each one becomes a complete note with a link back to the original, and I can browse, search and ask questions across all of them.",
        "Capture is the only part that touches the cloud. Everything after that, sorting notes into topics, indexing, search and the AI answers, runs on local models on the same mini PC as Daybook."
      ]
    },
    {
      id: "background",
      title: "Background",
      type: "text",
      body: [
        "I save a lot of reels and posts for myself, and I do go back to them. The problem is that images, videos and carousels aren't an easily searchable kind of data. There's no way to search through saved reels, so finding one means scouring through all of them, and I don't love going back to Instagram to do it, because if I have work to finish I don't want to get lost in a loop.",
        "The first version, which I called Knowledge Inbox, was just a receiver and a search index on the mini PC. Posts I share to a private Instagram thread get extracted by Muse and delivered as notes, and a collector running in Firefox picks up the posts I like on X every half hour, with no X API involved. Within a day it held a few dozen notes, and it now holds more than 1,600.",
        "Knowledge Inbox sounded pretentious. I'm a bit of a data hoarder, but at the end of the day it isn't just my hoard, it's a treasure trove, so I renamed it Trove. It's also a cuter, simpler name."
      ]
    },
    {
      id: "saving-isnt-finding",
      title: "Saving isn't finding",
      type: "text",
      body: [
        "Instead of summaries, every saved post becomes a reference: the complete captured text, its source link and dates, and a note of anything the capture couldn't read. The library is built for finding and reading things again rather than triaging what just came in, and saved posts stay references. A job post never turns into a task on its own; that's Daybook's job, and only when I decide.",
        "It has already paid off. I keep sending myself posts about Claude skills and job openings, and Trove has surfaced a lot of job opportunities that would otherwise have been buried in my saves."
      ]
    },
    {
      id: "ai",
      title: "How the AI works",
      type: "trove-pipeline",
      body: [
        "### Sorting notes into topics",
        "Twice a day, a small local model, Qwen 3 4B, reads notes that don't have a topic yet and gives each one a primary topic and up to two secondary ones, each backed by a quote from the note. Anything it isn't sure about goes to Unsorted instead of a guess. In a 30-note pilot it matched my own labels on 26.",
        "### Finding the right passages",
        "Ask is a retrieval-augmented (RAG) setup. Each note is split into passages of about 1,400 characters that remember exactly where they came from. A question runs a keyword search with SQLite FTS5 and BM25, which is fast and predictable, and optionally a meaning search against local EmbeddingGemma embeddings. The two rankings are merged with reciprocal rank fusion, so a passage that ranks well in either one shows up.",
        "### Answers that quote what I saved",
        "The first version had the model write a summary with quotes. On my hardware it took close to a minute, the summaries were generic, and some quotes didn't match the notes. Now the model only picks which retrieved passages answer the question, and the server checks each one against the stored text before copying it word for word, so every highlight is something I actually saved. A smaller model was about three times faster but got every citation wrong on a test question, so I kept the 4B one.",
        "### Choosing the embedding model",
        "I compared two versions of the same EmbeddingGemma model, Q8 and BF16, on a frozen snapshot of 1,621 notes. Both found the right note for every development question, and Q8 was slightly faster and smaller, so it shipped. Meaning search didn't improve recall over keywords; it mostly put the right note higher, at about 3.4 seconds against 0.03, so keyword search stays the default and meaning search is a click away. The next step is a held-out set of questions I label myself, covering exact names, paraphrases and questions Trove should decline."
      ],
      inlineMedia: [
        {
          afterParagraph: 6,
          media: {
            kind: "video",
            src: "/videos/trove/ask.mp4",
            poster: "/videos/trove/ask-poster.jpg",
            alt: "Asking Trove a question: finding references first, then picking AI highlights that quote the saved notes",
            width: 1440,
            height: 900
          },
          caption: "Finding references, then AI highlights that quote the notes."
        }
      ]
    },
    {
      id: "views",
      title: "The views",
      type: "text",
      body: [
        "**Notes and the reader.** A compact list with the source, date, title and a two-line preview, and a reader that keeps lines to a comfortable length, with tags and evidence tucked into disclosures.",
        "**Calendar.** Notes grouped by the date they were shared or posted, so I can browse what I was saving in a given week.",
        "**Graph.** Notes connected by the links and resources they share, with a timeline that plays back how the library grew.",
        "**Ask.** It sits beside the notes on a wide screen. Finding references is the default and needs no model, and AI highlights are a separate button.",
        "**Mobile.** The same library works on a phone, with the list and the reader reworked for a narrow screen.",
        "The first look, Index & Marginalia, was cream, aubergine and violet with Georgia headings. The current one is quieter, green on paper, with green kept for selection and the main action."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: "/videos/trove/calendar.mp4",
            poster: "/videos/trove/calendar-poster.jpg",
            alt: "Browsing Trove's calendar of share dates and opening a day's notes",
            width: 1440,
            height: 900
          },
          caption: "Browsing by the date things were saved."
        },
        {
          afterParagraph: 3,
          media: {
            kind: "video",
            src: "/videos/trove/graph.mp4",
            poster: "/videos/trove/graph-poster.jpg",
            alt: "Trove's graph of related notes, with the timeline playing back how the library grew",
            width: 1440,
            height: 900
          },
          caption: "The graph of related notes."
        },
        {
          afterParagraph: 5,
          media: { kind: "image", src: `${mediaPath}/phone-list.jpg`, alt: "Trove's notes list on a phone", width: 390, height: 844 },
          secondaryMedia: { kind: "image", src: `${mediaPath}/phone-reader.jpg`, alt: "A note open in Trove's reader on a phone", width: 390, height: 844 },
          caption: "The list and reader on a phone."
        },
        {
          afterParagraph: 6,
          media: { kind: "image", src: `${mediaPath}/before-index-marginalia.jpg`, alt: "The same note in the first Index and Marginalia interface", width: 1440, height: 900 },
          secondaryMedia: { kind: "image", src: `${mediaPath}/after-trove.jpg`, alt: "The same note in the current Trove interface", width: 1440, height: 900 },
          caption: "The first look, and the current one."
        }
      ]
    },
    {
      id: "privacy",
      title: "Keeping it private",
      type: "text",
      body: [
        "These are my saves, so they stay mine. Trove runs behind Cloudflare Access with an owner-only check inside the app, the notes and databases never go into Git, searches aren't logged, and only one model job runs at a time so it never starves the server Daybook also runs on."
      ]
    }
  ]
};
