import type { Project } from "@/types/project";

const mediaPath = "/images/projects/social-sprints";
const cover = `${mediaPath}/social-sprints-cover.jpg`;
const skills = ["Three.js", "WebGL", "JavaScript", "Vite", "Figma", "Interaction design", "Video production"];

export const socialSprints: Project = {
  id: "social-sprints",
  slug: "social-sprints",
  title: "Social Sprints",
  subtitle: "How do old friends catch up without losing the good stories?",
  oneLiner:
    "A storytelling companion for friend groups who only catch up every few months: save stories as face-down coasters, then take turns telling them when you are together.",
  summary:
    "Social Sprints was our entry to the SVSD design competition. Ritvi Warrier, Ananya Sarangi and I designed a way for close friends who now live apart to save stories as they happen and tell them at their next catch-up, and I built the playable three.js prototype and landing page.",
  section: "experiments",
  visibility: "public",
  entryType: "project",
  projectTypeLine: "Design Competition • Interactive Prototype",
  role: "Prototype developer, product and interaction design",
  meta: {
    org: "SVSD design competition",
    team: ["Arindam Tripathi", "Ritvi Warrier", "Ananya Sarangi"],
    teamType: "team",
    year: "2026",
    sortDate: "2026-10-22",
    dateRange: "October 2026"
  },
  detailMetadata: {
    role: "Prototype developer, product and interaction design",
    team: "Arindam Tripathi, Ritvi Warrier, and Ananya Sarangi",
    timeline: "SVSD design competition, October 2026",
    skills
  },
  categories: ["Interaction Design", "Product Design", "Engineering", "Mobile"],
  tech: skills,
  tags: ["Storytelling", "Friend groups", "Three.js", "Design competition"],
  featured: false,
  priority: 2,
  cardSize: "md",
  status: "Prototype",
  caseStudyDepth: "full",
  detailTemplate: "structured",
  visible: true,
  themeKey: "Web",
  thumbnail: cover,
  coverImage: cover,
  heroCaption: "Four screens from the hi-fi design: the face-down capsule, the person-first spinner, a story revealed, and gathering by bumping phones.",
  links: [
    { label: "Watch the competition video", href: "https://youtu.be/pW1PbZuD4zY", kind: "external" },
    { label: "Try the prototype", href: "https://socailsprints.vercel.app/app/", kind: "external" }
  ],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Social Sprints is a companion app for close friends who used to see each other every day and now catch up every few weeks or months. You save a story while it is still fresh as a face-down coaster, and when the group gets together, in person or on its usual call, everyone takes turns telling the stories they chose.",
        "Ritvi Warrier, Ananya Sarangi and I made it for the October 2026 SVSD design competition. Together we produced the concept, Figma designs and a competition video, and I built the playable prototype in three.js along with the landing page. We did not win."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: `${mediaPath}/teaser.mp4`,
            poster: `${mediaPath}/teaser-poster.jpg`,
            title: "Social Sprints teaser made from prototype recordings",
            controls: true
          },
          caption: "The landing page teaser, cut from recordings of the prototype. The full competition video is linked above."
        }
      ]
    },
    {
      id: "who-was-this-for",
      title: "Who was this for?",
      type: "text",
      body: [
        "The brief asked for a storytelling product that a specific group would love, even if other people might hate it. We picked established friend groups that have scattered: university friends after graduation, international students, friends who moved cities.",
        "I have been the long-distance friend myself. When you catch up that rarely, the good stories get lost. Some get flattened into a group-chat message that loses the delivery and the reactions, some get told one-to-one so half the group misses them, and the quieter friends struggle to get the floor at all. We had also seen friends online making literal agendas for their catch-ups, which told us people already wanted some structure."
      ]
    },
    {
      id: "the-spinner",
      title: "How did we go from a topic wheel to a person wheel?",
      type: "text",
      body: [
        "Ritvi's first information architecture used a wheel of story topics and equal turns. Once we walked through it, picking a topic took the choice away from the person whose story it was. We kept the equal turns and moved the spinner onto people instead, and then the person it lands on chooses one of their own coasters or passes. My memory is that Ananya suggested the switch, though I could be wrong about that.",
        "The spinner picks among the people present who still have stories and have had the fewest turns, and it avoids picking the same person twice in a row when anyone else is eligible. We also cut a visible timer we had planned, so each story could take as long as the group wanted."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/ia-overview.jpg`,
            alt: "Information architecture board with wireframes for home, adding a story, the wheel, the reveal and the archive",
            width: 1726,
            height: 1720
          },
          caption: "The information architecture, before the wheel moved from topics to people."
        }
      ]
    },
    {
      id: "why-coasters",
      title: "Why coasters?",
      type: "text",
      body: [
        "We wanted the story to feel like an object already on the table. We explored journals, event posters, envelopes, tickets, matchbooks, receipts and even a jukebox before landing on coasters. They belong on a kitchen or bar table, and putting one down and flipping it over gave capturing and revealing a story the same physical language.",
        "The front of a coaster shows the title, the author and how much steam it has, which is a group-visible teaser of one to three marks. The back holds the notes, photos or voice memo. Separately, everyone gets five private story points per group to say how much each story matters to them, so how juicy a story looks and how important it is to the person telling it stay different things.",
        "The author stays in control: they can mark a story as sensitive, choose when to tell it, and decide afterwards whether everyone, only the people who were there, or nobody can see it again. Untold stories carry over to the next round or go back to drafts."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "image",
            src: `${mediaPath}/design-explorations.jpg`,
            alt: "Moodboard and visual explorations including posters, envelopes, tickets and early coaster screens",
            width: 2400,
            height: 1616
          },
          caption: "Visual explorations on the way to coasters, with plum, cream and lime as the final palette."
        }
      ]
    },
    {
      id: "gathering",
      title: "How does a group start a round?",
      type: "text",
      body: [
        "Requiring every friend to show up would let one absence cancel the whole thing, so a round starts once enough people have gathered. In person, friends bump the tops of their phones together; on a call, they slide to take their seat. When the group crosses the threshold, the coasters turn over and the spinner takes it from there."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "image",
            src: `${mediaPath}/hifi-before-during.jpg`,
            alt: "Hi-fi screens for capturing stories before the catch-up and taking turns during it",
            width: 2400,
            height: 1066
          },
          caption: "Hi-fi screens for before and during a catch-up."
        }
      ]
    },
    {
      id: "the-prototype",
      title: "What does the prototype actually do?",
      type: "text",
      body: [
        "I built the prototype as a mobile web app with Vite and vanilla JavaScript, and drew the coasters in three.js in a shared WebGL layer above the interface. HTML slots take the taps and tell each coaster where to sit, and each coaster keeps a stable key across screens, so it travels to its new spot with a lift and a flip instead of popping in again. Each coaster has a crimped edge, visible thickness and a printed front and back, and there is a flat fallback if WebGL is not available.",
        "It runs the whole story from saving a coaster, through the gather, the spin and the reveal, to the end-of-round screen where untold stories carry over. A persona switcher let us record the same table from each friend's phone for the video, and simulated timers bring friends in one by one, since there is no real multi-device session yet. I also set up deployments through GitHub Actions with preview builds, after the default Vercel integration blocked commits from my teammates.",
        "Ritvi built the spinner and next-round animation, the end-of-round grouping and the fix that kept coasters from covering the gather control. Ananya built the shared story-detail layout, the seed imagery, and refinements to the gather, reveal and selection screens."
      ],
      inlineMedia: [
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/hifi-after.jpg`,
            alt: "Hi-fi screens for after the catch-up: what stays visible, past rounds and a fresh capsule",
            width: 1536,
            height: 580
          },
          caption: "After the catch-up, each author decides who can see their story again."
        }
      ]
    },
    {
      id: "reflection",
      title: "Reflection",
      type: "reflection",
      body: [
        "We did not win, and the honest gap is that we never tested it with a real group across two actual catch-ups, which is the only way to know whether people save stories in between and whether the spinner makes room for the quieter friends. Friends who saw it said they would use it with our college group, and I would want to see that hold up once they actually use it.",
        "If we picked it back up, the next steps would be a real shared session with invites and presence, proper visibility controls on the server, and a test of the slide-to-join with real attendance before tuning the phone bump."
      ]
    }
  ]
};
