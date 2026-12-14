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
      title: "What were we trying to solve?",
      type: "text",
      body: [
        "The hackathon asked us to build agentic apps. Google had just shown A2UI at the summit, which lets an agent describe an interface that the app renders with its own components. I wondered what would happen if that interface could take shape in the room around you.",
        "When I first tried the glasses in June, back when they were called Project Aura, I kept thinking about the work I already split across my laptop, phone, and headset. What could the glasses and their operating system take on? Could an agent be integrated deeply enough that I could ask for the interface I needed and have it there at a glance, even if that combination of tools did not already exist? If I am rehearsing a presentation, for example, I want my notes in front of me and a timer next to them. I should be able to ask for both in one sentence."
      ]
    },
    {
      id: "the-two-hour-hackathon",
      title: "What could we build in two hours?",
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
        "### An open palm to bring the agent into view",
        "I had an image of David holding up an orb in Prometheus in mind. An open palm felt like a natural way to bring an object into view and give the agent a place in the room. We used the same hand to finish the interaction. You open it to start talking and close it to send.",
        "### Feedback built into the interaction",
        "The orb moves with your voice while the words appear as you speak. When you close your hand and send the request, a ring appears while Gemini works. The gesture, the orb, and the transcript each tell you something about what just happened. The captions also let you check what the app heard before you send, which brought me back to Jazmin Cano’s talk the day before about how accessibility features end up helping more people.",
        "### A glass orb you can see through",
        "We wanted the orb to feel like something you were holding in your palm, with the room still visible through it. We used iridescence around the edges and bright highlights to give the glass a shape, and let the light and movement change with your voice so the same object could tell you it was listening."
      ]
    },
    {
      id: "how-it-works",
      title: "How does it work?",
      type: "text",
      body: [
        "### From an open palm to a voice request",
        "We use the hand joints from ARCore for Jetpack XR to tell when a palm is open and facing the wearer, then track the transition to a closed fist. Separate thresholds and short hold times keep the orb from flickering while your hand is halfway between gestures. Once the palm opens, Android speech recognition feeds partial results into the captions, and closing the fist sends the final transcript. A custom OpenGL ES renderer draws the glass and reacts to speech while you talk.",
        "### How a request becomes tools in the room",
        "We send Gemini the transcript and descriptions of the three tools we built. Gemini returns a structured response that the app validates before creating and placing the tools. The A2UI Compose library renders the agent’s text inside the panels, and the app handles the teleprompter, timer, and charts as native Android XR components. A chart can sit in a panel or stand on the floor, where you can pinch a bar to see the score, opponent, and rank.",
        "### How the tools get documents and spreadsheets",
        "We built a read-only Google Drive connection for Docs and Sheets, with sign-in and file loading handled by the app. That lets the teleprompter read a document and the chart use a spreadsheet without sending either file to Gemini for tool selection. For the demo, we used built-in sample basketball data so we could show the full flow without signing in."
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
