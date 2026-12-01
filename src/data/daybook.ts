import type { Project } from "@/types/project";

const mediaPath = "/images/projects/daybook";
const cover = `${mediaPath}/home-desktop.jpg`;
const skills = [
  "Python",
  "SQLite",
  "PWA",
  "MCP server",
  "Google Calendar API",
  "E-ink (Kindle)",
  "Self-hosting",
  "Interaction design"
];

export const daybook: Project = {
  id: "daybook",
  slug: "daybook",
  title: "Daybook",
  subtitle: "Can a planner help you start, come back, and tell the truth about your day?",
  oneLiner:
    "A self-hosted planner built around starting work, returning after interruptions, and an honest plan-versus-actual review, with a Kindle on my desk as its quiet display.",
  summary:
    "Daybook is the planner I built for myself. It is grounded in research on adult ADHD planning support, keeps the final say on my plan with me, lets AI assistants read and propose plans over MCP, and shows Now and Next on a jailbroken Kindle on my desk.",
  section: "work",
  visibility: "public",
  entryType: "project",
  projectTypeLine: "Personal Product • Self-Hosted",
  role: "Solo designer and developer",
  meta: {
    org: "Personal project",
    teamType: "solo",
    year: "2026",
    sortDate: "2026-11-24",
    dateRange: "Nov 2026 – Present"
  },
  detailMetadata: {
    role: "Solo designer and developer",
    team: "Independent",
    timeline: "November 2026 to present",
    skills
  },
  categories: ["AI Systems", "Interaction Design", "Engineering", "Research"],
  tech: skills,
  tags: ["Planning", "Calm technology", "MCP", "E-ink"],
  featured: true,
  priority: 6,
  cardSize: "lg",
  status: "Live",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "AI",
  thumbnail: cover,
  coverImage: cover,
  heroCaption: "Daybook's Home on a laptop, with sample projects and calendar blocks.",
  relatedLinks: [{ label: "Read about Trove, the library that runs on the same server", href: "/work/trove" }],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Daybook is a planner I built for myself. It runs on an $87 off-lease HP mini PC on my desk, works in the browser and as a phone app, syncs focus time to Google Calendar, and puts what I am doing now and what comes next on a jailbroken Kindle that sits next to my keyboard.",
        "Most planners are good at recording what you meant to do. I wanted one that also helps with the parts that usually go wrong: getting started, coming back after an interruption, and looking at the day afterwards without pretending it went to plan.",
        "**The design is grounded in research on adult ADHD and planning support, and the approval of each day's plan stays with me.**"
      ],
      inlineMedia: [
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/calendar-week.jpg`,
            alt: "Daybook's week calendar with the scheduled block, its first action, and the next commitment shown above the grid",
            width: 1440,
            height: 852
          },
          caption: "The calendar keeps what is scheduled now, its first action, and the next commitment above the grid."
        }
      ]
    },
    {
      id: "why-i-built-it",
      title: "Why did I build it?",
      type: "text",
      body: [
        "It started with the Kindle. I had seen someone turn a jailbroken Kindle into a desk dashboard and I have been fascinated by e-ink for years, so I wanted a screen that could show my day without glowing, buzzing, or pulling me into my phone. That idea comes from Mark Weiser and John Seely Brown's work on calm technology, where information sits at the edge of your attention and you look at it only when you choose to.",
        "Once the screen worked, the question became what it should show. My tasks and calendar were spread across apps that each knew a little about my day, and none of them could tell me what I had actually done compared with what I had planned. So the dashboard turned into a planner, and the planner turned into the most important part of the whole system."
      ]
    },
    {
      id: "research",
      title: "What research is Daybook based on?",
      type: "text",
      body: [
        "Before redesigning the planner I put together a research synthesis on adult ADHD and planning support, covering clinical trials of planning and organization skills, prospective memory and time-based cues, and work on accountability, self-criticism and returning to tracking after a lapse. I labelled each finding by how directly it applied: direct evidence from adults with ADHD, transfer evidence from other populations or settings, and design hypotheses that Daybook would still need to test. Most interface choices fall into the third group. Keeping those labels attached made it much harder to claim more than a feature could support.",
        "### Planning skills, offered at the moment they are needed",
        "Trials of structured CBT and metacognitive approaches, such as Safren et al. (2010) and Solanto et al. (2010), bundle organizing, starting, managing distractions and reviewing. They do not show that a calendar widget is the active ingredient. The useful translation for an app is to put a skill where it is needed: a first action before starting, a place to park a stray thought during work, a return note when pausing, and a review that changes the next plan.",
        "### Cues that fit the intention",
        "Prospective memory research separates remembering an intention from acting on it, and time-based cues behave differently from event-based ones (Altgassen et al., 2014). Daybook supports reminders at a clock time, relative to a session, or after an observed action, and it treats a calendar end time as a scheduled boundary rather than proof that something happened.",
        "### Feedback that is accurate without being harsh",
        "Progress monitoring improves goal attainment on average (Harkin et al., 2016), and adults with ADHD report more perceived criticism and lower self-compassion (Beaton et al.). Daybook therefore shows a late start as a plain fact next to what changed and what comes next. A missing record stays missing; it never turns into zero minutes or a failure.",
        "### Expecting interruption and return",
        "Research on self-tracking describes lapses and returns as normal (Epstein et al., 2015), and a short plan for resuming interrupted work reduces attention residue (Leroy and Glomb, 2018). That is where return notes and a start-from-today mode after a gap came from."
      ]
    },
    {
      id: "how-it-works",
      title: "How does Daybook work?",
      type: "text",
      body: [
        "### A small daily surface over a richer model",
        "The home screen stays short: Now, Next, a few meaningful intentions, quick capture, and a way to adjust the rest of the day. Underneath, tasks, projects, reservations, reminders and observations are separate records, so moving a focus session never silently moves a 4 p.m. call attached to it, and checking off a reminder never marks the work session as done.",
        "### The plan is mine to approve",
        "I wanted to approve the plan myself because I know myself best, including priorities, implicit deadlines and how much I can realistically fit into a day, which an assistant cannot see. The first plan I adopt each day becomes the baseline, later adoptions are recorded as revisions, and the original is never erased. ChatGPT and Claude can connect to Daybook through an OAuth-protected MCP server I host, read my tasks and reminders, and call a preview tool that checks the candidate plan for meals, sleep and personal time, but adopting it is a button only I press.",
        "### An honest daily review",
        "Timers, manual reports and approximate times all record what actually happened, separately from what was planned. The daily review compares them by clock-time overlap and says so plainly. If the baseline was late or coverage is incomplete, it withholds the percentage instead of inventing one, and outcomes like complete, partial or dropped are mine to record."
      ],
      inlineMedia: [
        {
          afterParagraph: 6,
          media: {
            kind: "image",
            src: `${mediaPath}/daily-review-phone-wide.jpg`,
            alt: "Daybook's daily review on a phone, comparing the adopted baseline with recorded focus intervals using synthetic data",
            width: 1600,
            height: 900
          },
          caption: "The daily review on a phone, with synthetic data. The percentage describes timing overlap, not productivity."
        }
      ]
    },
    {
      id: "the-kindle",
      title: "What does the Kindle on my desk do?",
      type: "text",
      body: [
        "The Kindle Paperwhite 5 runs a small native client that draws frames rendered on the server. One library entry opens Daybook and music together. Daybook shows Now, Next and today's tasks, and checking one off strikes it through with a 60-second Undo. The music view shows what is playing on Spotify with play, pause, next and a read-only queue. I use it to keep the day in front of me at a glance and to change songs without breaking my flow.",
        "The Kindle never holds the Daybook credential. It sends the raw touch position along with the ID of the frame it was showing, and the server decides which action that maps to and checks the task's version before writing anything. Stale frames and unknown taps have their own failure paths, and the client can hide cached tasks when it loses the connection.",
        "Using it on the device changed a lot. My first scaffold had heavy controls, the music view was sparse, only three of fourteen tasks fit, the footer buttons moved between screens, and the frontlight stayed on. The redesign moved to a clearer type hierarchy, quiet grayscale, a paged task list, fixed navigation, a corner Flash to clear ghosting, idle dimming, and a clean exit back to the Kindle library. I also left out Repeat and Volume so the music view stays something I glance at."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "image",
            src: `${mediaPath}/kindle-kindle-task-pages.png`,
            alt: "Kindle frame showing Daybook's paged task list in grayscale",
            width: 1236,
            height: 1648
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/kindle-kindle-now-playing-card.png`,
            alt: "Kindle frame showing the now playing card with play and next controls",
            width: 1236,
            height: 1648
          },
          caption: "Server-rendered Kindle frames for tasks and music, shown here with sample content."
        }
      ]
    },
    {
      id: "what-broke",
      title: "What broke along the way?",
      type: "text",
      body: [
        "Because I rely on Daybook for my own schedule, each release goes out with a backup, a health check and an automatic rollback. The first protected rollout on November 21 failed because a restrictive file permission from the backup step carried into package installation; it rolled back on its own, and the retry went through after a scoped fix and a database integrity check. An early Kindle bridge deploy rolled back because its smoke check probed the wrong network address.",
        "The November 24 release ran 212 Python tests and 31 JavaScript checks, followed by a live check that created a Google Calendar focus block, moved it, and cancelled it with nothing left behind. Physical phone install and background notifications are still on my acceptance list."
      ]
    },
    {
      id: "reflection",
      title: "Reflection",
      type: "reflection",
      body: [
        "The most useful thing the research did was stop me from overclaiming. A first action or a return note is a reasonable translation of what planning trials teach, but the trials do not tell me that my button works, so I treat each feature as something to check against how my days actually go.",
        "What I have not done yet is the study the whole thing was built to answer. The plan is a two-week diary of Kindle glances against phone pickups, and a seven-day trial of Daybook's daily review, so I can see whether the calm-technology idea holds up with numbers from my own desk."
      ]
    }
  ]
};
