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
  subtitle: "What would it take to actually find the things I save?",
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
    dateRange: "Fall 2026 – Present"
  },
  detailMetadata: {
    role: "Solo designer and developer",
    team: "Independent",
    timeline: "Fall 2026 to present",
    skills
  },
  categories: ["AI Systems", "Engineering", "Data"],
  tech: skills,
  tags: ["Local AI", "RAG", "Search", "Personal knowledge"],
  featured: false,
  priority: 7,
  cardSize: "md",
  status: "Live",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "AI",
  thumbnail: cover,
  coverImage: cover,
  logoTile: {
    motion: "zoom",
    alt: "Trove",
    wordmark: "Trove",
    background: "radial-gradient(circle at 50% 45%, #3a2a1c 0%, #221810 60%, #140e09 100%)",
    foreground: "#f3e6d2"
  },
  relatedLinks: [{ label: "Read about Daybook, the planner on the same server", href: "/work/daybook" }],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Trove is my private library of the posts I save from Instagram and X: hiring announcements, research threads, design references, tutorials, and the occasional good idea I would otherwise never see again. It turns each one into a Markdown note with its source link and lets me browse, search and ask questions across all of them.",
        "**Capture is the only part that touches the cloud.** Muse extracts and summarizes Instagram posts, and X posts are collected locally. Once a note reaches the HP mini PC on my desk, the categorization, search indexing and AI highlights all run on local models through Ollama."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/trove-pipeline.png`,
            alt: "Diagram showing capture through Muse and local Firefox on the left, and categorization, indexing, search and highlights running locally on the desk server on the right",
            width: 1600,
            height: 640
          },
          caption: "Capture runs in the cloud, while categorization, indexing, search and highlights run on the desk server."
        }
      ]
    },
    {
      id: "why-i-built-it",
      title: "Why did I build it?",
      type: "text",
      body: [
        "It started with an Instagram thread where links and posts get shared all the time, and the useful ones kept disappearing under everything else. Saving them inside Instagram or X did not help much either, because neither app lets you search what you saved by what it actually said.",
        "I wanted three things: every saved post as a complete, readable note with a link back to the original, a way to find it again by meaning as well as by keyword, and all of it kept on hardware I own."
      ]
    },
    {
      id: "local-ai",
      title: "What does the local AI do?",
      type: "text",
      body: [
        "### Sorting notes into topics",
        "Twice a day, a Qwen 3 4B model checks notes that do not have a category yet. It returns one primary topic and up to two secondary topics, each with a quote from the note as evidence, and anything it is unsure about goes to Unsorted instead of a guess. Before turning it on I ran a 30-note pilot: it agreed with my reference labels on 26 of 30 primary topics and returned an exact supporting quote for 27. The misses were instructive, like a workout post filed under Careers, so secondary labels still need my review.",
        "### Search that explains itself",
        "Each note is split into 1,400-character windows with exact offsets back to the source. Keyword search with SQLite FTS5 and BM25 is the default because it is fast and predictable. An optional mode adds local EmbeddingGemma vectors and merges the two rankings with reciprocal rank fusion. If the model, memory or index is not available, Trove says so and falls back to keywords where I can see it.",
        "### Highlights that quote the saved text",
        "My first version asked a model to summarize what it found, which made it hard to tell what a note really said. Now a local Qwen model only picks excerpt IDs from the retrieved passages. The server checks each ID, hash and offset and copies the saved wording exactly, so every highlight points back to a real note."
      ]
    },
    {
      id: "evaluation",
      title: "How did I choose the embedding model?",
      type: "text",
      body: [
        "I ran both precision versions of the same 300M EmbeddingGemma model on a frozen snapshot of 1,621 notes and 4,943 passages. The Q8 version indexed everything in 45.8 minutes. The BF16 version stopped at 3,648 passages when the server's memory guard tripped and had to resume from saved batches.",
        "On eight development questions with known answers, both versions found an expected note every time, with a mean recall of 0.9375. Hybrid search lifted the mean reciprocal rank from 0.917 with keywords alone to 1.000, while median retrieval time went from 0.027 seconds to about 3.4 seconds. Since BF16 matched Q8's relevance at a slightly higher latency and a bigger file, I shipped Q8 on November 20 as the optional mode and kept keywords as the default.",
        "Eight questions only makes a development set, and it does not yet cover exact names, paraphrases or questions Trove should decline to answer. My November 29 audit lays out a held-out set for those cases and separate timing for each stage."
      ]
    },
    {
      id: "using-it",
      title: "What is it like to use?",
      type: "text",
      body: [
        "The library has reader and export views, a calendar of when things were shared, a graph of related notes, and an Ask panel that sits beside the notes on a wide screen. When I searched for \"rag\" by keyword I got far too many results, because the word shows up everywhere in my saves. Ask worked much better for reviewing what I had already built, pulling together what I had saved about it online, and finding ideas for improving my own retrieval.",
        "On November 29 I moved it behind Cloudflare Access with an owner-only check in the app, so I can use it from my phone while signed-out visitors get turned away. The notes and databases stay on the server and never go into the project's Git repository."
      ]
    },
    {
      id: "reflection",
      title: "Reflection",
      type: "reflection",
      body: [
        "Running everything on an $87 mini PC set the real constraints: memory guards, cold starts, and a 21-second highlight request that reminded me how slow a small model can feel on a CPU. Those limits pushed me toward choices I now prefer anyway, like keyword search as the dependable default and highlights that copy text instead of rewriting it.",
        "Next I want a proper held-out evaluation and end-to-end latency numbers, and a pilot that reads the original images and video, since some of what I save never made it into the captured text."
      ]
    }
  ]
};
