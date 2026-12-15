import type { Project } from "@/types/project";

const mediaPath = "/images/projects/social-sprints";
const cover = `${mediaPath}/social-sprints-cover.jpg`;
const skills = ["Three.js", "WebGL", "JavaScript", "Vite", "Figma", "Interaction design", "Video production"];

export const socialSprints: Project = {
  id: "social-sprints",
  slug: "social-sprints",
  title: "Social Sprints",
  subtitle: "A storytelling prototype for close friends who rarely get to catch up.",
  oneLiner:
    "A storytelling companion for friend groups who only catch up every few months: save stories as face-down coasters, then take turns telling them when you are together.",
  summary:
    "Honorable Mention at the 2026 SVSD Design Competition for a playable storytelling prototype built for friends who live apart.",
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
    { label: "Watch the competition video", href: "https://youtu.be/pW1PbZuD4zY", kind: "external" }
  ],
  relatedLinks: [
    { label: "Test out the prototype", href: "https://socailsprints.vercel.app/app/" }
  ],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "**Honorable Mention at the 2026 SVSD Design Competition.** The Silicon Valley School of Design ran the student design and prototyping competition with support from Clay and DoorDash.",
        "Social Sprints is a companion app for close friends who used to see each other every day and now catch up every few weeks or months. You save a story while it is still fresh as a face-down coaster, and when the group gets together, in person or on its usual call, everyone takes turns telling the stories they chose.",
        "Ritvi Warrier, Ananya Sarangi and I made it for the October 2026 SVSD design competition. Together we produced the concept, Figma designs and a competition video, and I built the playable prototype in three.js along with the landing page."
      ],
      inlineMedia: [
        {
          afterParagraph: 3,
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
      id: "background",
      title: "Background",
      type: "text",
      body: [
        "The brief asked for a storytelling product that a specific group would love, even if other people might hate it. We picked established friend groups that have scattered: university friends after graduation, international students, friends who moved cities.",
        "I have been the long-distance friend myself. When you catch up that rarely, the good stories get lost. Some get flattened into a group-chat message that loses the delivery and the reactions, some get told one-to-one so half the group misses them, and the quieter friends struggle to get the floor at all. We had also seen friends online making literal agendas for their catch-ups, which told us people already wanted some structure."
      ]
    },
    {
      id: "design-decisions",
      title: "Design decisions",
      type: "text",
      body: [
        "### The turn-taking spinner",
        "Ritvi's first information architecture used a wheel of story topics and equal turns. When we walked through it, we realized that picking a topic could put someone on the spot. They might have saved a story weeks ago and feel differently about telling it once they saw who was at the table. We kept the equal turns and moved the spinner onto people. When it lands on you, you can choose one of your own coasters or pass.",
        "The spinner picks among the people present who still have stories and have had the fewest turns. It skips the last storyteller when someone else is eligible, so people get another chance to speak before someone goes again. We also cut the visible timer. The spinner helps the group hand over the floor, and the person telling the story can take as long as the group wants.",
        "### Story coasters",
        "We wanted the story to feel like an object already on the table. We explored journals, event posters, envelopes, tickets, matchbooks, receipts and even a jukebox before landing on coasters. They belong on a kitchen or bar table, and putting one down and flipping it over gave capturing and revealing a story the same physical language.",
        "The front of a coaster shows the title, the author and how much steam it has, which is a group-visible teaser of one to three marks. The back holds the notes, photos or voice memo. Separately, everyone gets five private story points per group to say how much each story matters to them, so how juicy a story looks and how important it is to the person telling it stay different things.",
        "The author stays in control: they can mark a story as sensitive, choose when to tell it, and decide afterwards whether everyone, only the people who were there, or nobody can see it again. Untold stories carry over to the next round or go back to drafts."
      ],
      inlineMedia: [
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/ia-overview.jpg`,
            alt: "Information architecture board with wireframes for home, adding a story, the wheel, the reveal and the archive",
            width: 1726,
            height: 1720
          },
          caption: "The information architecture, before the wheel moved from topics to people."
        },
        {
          afterParagraph: 5,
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
      id: "the-catch-up-flow",
      title: "The catch-up flow",
      type: "text",
      body: [
        "**Before the catch-up.** When something happens that you want to tell the group, you put down a face-down coaster. Friends can see the title and teaser. You can leave yourself a note, photo, or voice memo on the back for when it's your turn.",
        "**Starting a round.** Requiring every friend to show up would let one absence cancel the whole thing, so a round starts once enough people have gathered. In person, friends bump the tops of their phones together; on a call, they slide to take their seat. When the group crosses the threshold, the coasters turn over and the spinner takes it from there.",
        "**Telling stories and wrapping up.** On your turn, pick one of your coasters to flip and tell the story, or pass. At the end of the round, decide who can see each story again and which untold stories you want to carry over."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/hifi-before-during.jpg`,
            alt: "Hi-fi screens for capturing stories before the catch-up and taking turns during it",
            width: 2400,
            height: 1066
          },
          caption: "Hi-fi screens for before and during a catch-up."
        },
        {
          afterParagraph: 3,
          media: {
            kind: "video",
            src: `${mediaPath}/catch-up-walkthrough.mp4`,
            poster: `${mediaPath}/catch-up-walkthrough-poster.jpg`,
            alt: "The Social Sprints prototype shows a story coaster being saved, friends joining with a phone bump, the spinner picking a storyteller, a coaster flipping to reveal a photo, and choices for what to keep after the round.",
            width: 636,
            height: 1332
          },
          caption: "A round in the competition prototype, from saving a story to deciding what stays on the table."
        }
      ]
    },
    {
      id: "the-prototype",
      title: "Building the prototype",
      type: "text",
      body: [
        "I built the prototype as a mobile web app with Vite and vanilla JavaScript, and drew the coasters in three.js in a shared WebGL layer above the interface. HTML slots take the taps and tell each coaster where to sit, and each coaster keeps a stable key across screens, so it travels to its new spot with a lift and a flip instead of popping in again. Each coaster has a crimped edge, visible thickness and a printed front and back, and there is a flat fallback if WebGL is not available.",
        "For the competition, I needed the whole round to work on one device. You can save a coaster, open the table once enough seats fill, spin for the next storyteller, and decide what happens to untold stories at the end. A tap stands in for the phone bump, and timers bring friends to the table one by one, including someone who arrives after the first story. A persona switcher let us record the same table from each friend's point of view for the submission video. I also set up deployments through GitHub Actions with preview builds after the default Vercel integration blocked commits from my teammates.",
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
      id: "where-it-stands",
      title: "Takeaways and what’s next",
      type: "text",
      body: [
        "I wanted to see what happened when friends brought Social Sprints into a catch-up they were already having. We tried it with a real group across two catch-ups, and people who took part found it life-changing.",
        "The part I keep coming back to is the time between calls. Something happens on a Tuesday and you already know who you want to tell. By the time everyone gets together a month later, there’s a month of other stuff to catch up on. A catch-up starts long before anyone gets on the call. I want it to take a few seconds to save a story and for it to still feel worth telling when the group is back together.",
        "We’re still building Social Sprints. I’ll share more when it’s ready to try."
      ]
    }
  ]
};
