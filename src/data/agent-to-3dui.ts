import type { Project } from "@/types/project";

const mediaPath = "/images/projects/agent-to-3dui";
const cover = `${mediaPath}/thumbnail-poster.jpg`;
const skills = ["Kotlin", "Jetpack XR", "OpenGL ES", "Hand tracking", "Interaction design", "Spatial data visualization"];

export const agentTo3dui: Project = {
  id: "agent-to-3dui",
  slug: "agent-to-3dui",
  title: "Agent-to-3DUI",
  subtitle: "What happens when an AI agent builds an interface around you?",
  oneLiner: "An Android XR app that builds spatial tools from a spoken request. Innovation Award, Android Dev Summit 2026.",
  summary: "An Android XR prototype for XREAL Aura that turns spoken requests into working tools in the room. It won the Innovation Award at Android Dev Summit 2026.",
  section: "work",
  visibility: "public",
  entryType: "hackathon",
  projectTypeLine: "Android XR App • Hackathon Project",
  role: "Co-creator, original concept, XR and interaction engineering",
  meta: {
    org: "Android Dev Summit",
    team: ["Arindam Tripathi", "Tejas Shroff", "Horacio Torrendell"],
    teamType: "team",
    year: "2026",
    sortDate: "2026-10-29",
    dateRange: "October 29, 2026",
    location: "Mountain View"
  },
  detailMetadata: {
    role: "Co-creator, original concept, XR and interaction engineering",
    team: "Arindam Tripathi, Tejas Shroff, and Horacio Torrendell",
    timeline: "Android Dev Summit hackathon, October 29, 2026",
    skills
  },
  categories: ["XR / Spatial", "AI Systems", "Interaction Design", "Engineering"],
  tech: skills,
  tags: ["Android XR", "XREAL Aura", "Gemini", "Generative UI"],
  featured: true,
  homeOrder: 2,
  priority: 1,
  cardSize: "xl",
  status: "Completed",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "XR",
  thumbnail: cover,
  coverImage: cover,
  video: {
    src: `${mediaPath}/palm-interaction.mp4`,
    poster: `${mediaPath}/palm-interaction-poster.jpg`,
    title: "Summoning Gemini with an open palm on XREAL Aura",
    natural: true
  },
  previewVideo: {
    src: `${mediaPath}/thumbnail-loop.mp4`,
    poster: cover,
    controlPosition: "top-right",
    title: "Agent-to-3DUI animated cover"
  },
  heroAward: "Innovation Award, Android Dev Summit 2026",
  relatedLinks: [
    { label: "Read my Android Dev Summit write-up", href: "/writing/android-dev-summit-2026" }
  ],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Agent-to-3DUI is an Android XR app for XREAL Aura that turns a spoken request into tools you can use around you. Tejas Shroff, Horacio Torrendell, and I built it in two hours at the Android Dev Summit 2026 hackathon.",
        "Open your palm and a glass orb appears in your hand. Tell it what you need, then close your fist to send the request. Gemini can bring up a teleprompter and a focus timer beside each other, or turn a spreadsheet into a chart you can walk around.",
        "**We were the only team to demo on Android XR hardware, and we won the Innovation Award.**"
      ],
      inlineMedia: [
        {
          afterParagraph: 3,
          media: {
            kind: "video",
            src: `${mediaPath}/agent-to-3dui-demo.mp4`,
            poster: `${mediaPath}/floor-chart-poster.jpg`,
            title: "One-minute walkthrough of Agent-to-3DUI on XREAL Aura",
            controls: true
          },
          caption: "One-minute walkthrough on XREAL Aura, using sample basketball data for the floor chart."
        }
      ]
    },
    {
      id: "problem-and-motivation",
      title: "The problem",
      type: "text",
      body: [
        "The hackathon asked us to build agentic apps. Google had just shown A2UI at the summit, which lets an agent describe an interface that the app renders with its own components. I wondered what would happen if that interface could take shape in the room around you.",
        "When I first tried the glasses in June, back when they were called Project Aura, I kept thinking about the work I already split across my laptop, phone, and headset. What could the glasses and their operating system take on? Could an agent be integrated deeply enough that I could ask for the interface I needed and have it there at a glance, even if that combination of tools did not already exist? If I am rehearsing a presentation, for example, I want my notes in front of me and a timer next to them. I should be able to ask for both in one sentence."
      ]
    },
    {
      id: "the-two-hour-hackathon",
      title: "The process",
      type: "text",
      body: [
        "We had a two-hour build window and about a minute to show it to the judges. We started with a request we could explain in one breath, asking for a teleprompter that reads a Google Doc and a focus timer next to it. We added a spreadsheet chart to see what changed when the result took up space on the floor."
      ]
    },
    {
      id: "design-decisions",
      title: "Design decisions",
      type: "text",
      body: [
        "I kept thinking about the android David in Prometheus holding up an orb in front of the Engineer. I liked the idea that something you could hold in your palm might contain the answers you’d come looking for. An open palm felt like a natural way to bring the agent into view. You decide when to open your hand and start speaking, and when to close it to finish and send the request.",
        "Once the orb was in your hand, we wanted it to feel like something you were holding while keeping the room visible through it. Iridescent edges and bright highlights give the glass its shape. The light and movement change with your voice, so you can see that the agent is listening. When you close your hand to send the request, a ring appears while Gemini works.",
        "The captions let you check what the app heard before you send. That brought me back to Jazmin Cano’s talk the day before about how accessibility features end up helping more people. Here, being able to read back what you said also gives you a chance to catch a mistake before the agent acts on it."
      ]
    },
    {
      id: "how-it-works",
      title: "How does it work?",
      type: "text",
      body: [
        "Say you want a teleprompter for a Google Doc and a focus timer next to it. Turn an open palm toward yourself to bring up the orb, then ask for both. ARCore tracks your hand, and Android speech recognition updates the captions as you speak. You can close your fist to finish and send the request.",
        "Gemini gets the transcript and a list of the tools we built. It sends back a plan that says which panels to open and how to configure them, including options like the timer duration. The app checks that the requested panels are supported and the timer is within range, then creates the tools in the room. A2UI Compose renders the agent’s text inside the panels. The app handles the tools themselves.",
        "Once the teleprompter is open, you can pick a Doc in the panel. A chart works the same way: choose a range from a Sheet once the panel opens. The app loads those files through read-only Google Drive access and keeps their contents out of the request to Gemini. For the hackathon walkthrough, a built-in demo mode supplied a sample script and fictional basketball scores without a sign-in. With the chart on the floor, you could pinch a bar to see the score, opponent, and rank.",
        "I’d like to see what happens when the agent can set up a whole workspace from one request. Say I’m rehearsing a talk. I could ask for my notes at eye level, a timer off to the side, and the sales chart by the whiteboard where I’ll explain it. If the chart gets in the way, I could move it by hand or ask the agent to put it somewhere else. That’s what interests me about building this out: I could describe what I’m about to do, get a room set up for it, and still decide where everything belongs."
      ]
    },
    {
      id: "reflection",
      title: "Reflection",
      type: "reflection",
      body: [
        "The hardest part of the hackathon was getting the gestures, speech, and spatial tools to work together in the time we had. We needed the whole chain to work by the time we stood up to demo. My favorite moment was when the orb appeared in my palm and stayed there.",
        "I also skipped lunch to build an interactive version of a square IKEA wall clock I had as a kid. I liked how it felt to turn, and I wanted to see if I could get that feeling into the glasses. I got most of it working and then cut it. With a minute to show the project, I wanted people to see one request go all the way from opening a hand to getting something they could use. The plain timer was enough for that."
      ]
    }
  ]
};
