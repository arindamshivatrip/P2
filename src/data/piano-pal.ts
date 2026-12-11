import type { Project } from "@/types/project";

const mediaPath = "/images/projects/piano-pal";
const cover = `${mediaPath}/thumbnail-poster.jpg`;
const skills = ["Unity", "C#", "Android XR", "OpenXR", "ArUco markers", "Hand tracking", "Interaction design"];

export const pianoPal: Project = {
  id: "piano-pal",
  slug: "piano-pal",
  title: "Piano Pal",
  subtitle: "An AR piano teacher for XREAL Aura glasses.",
  oneLiner:
    "An AR piano teacher on XREAL Aura glasses that turns a real keyboard into the lesson: the next key and finger light up on the piano, it listens to what you play, and a voice coach helps between attempts.",
  summary:
    "Piano Pal is an AR piano teacher I came up with and built with Jordan Muniz, Canady Mitchem and Nehemiah Oginni at Immerse the Bay 2026. You keep your eyes on a real Yamaha P71 while the glasses show the score, the next key and finger, and a coach that knows exactly how you just played.",
  section: "work",
  visibility: "public",
  entryType: "hackathon",
  projectTypeLine: "Android XR App • Hackathon Project",
  role: "Original concept, spatial computing and AR systems",
  meta: {
    org: "Immerse the Bay 2026, Stanford",
    team: ["Arindam Tripathi", "Jordan Muniz", "Canady Mitchem", "Nehemiah Oginni"],
    teamType: "team",
    year: "2026",
    sortDate: "2026-11-15",
    dateRange: "November 13 – 15, 2026",
    eventDates: { start: "2026-11-13", end: "2026-11-15" },
    location: "Stanford, CA"
  },
  detailMetadata: {
    role: "Original concept, spatial computing and AR systems",
    team: "Arindam Tripathi, Jordan Muniz, Canady Mitchem, and Nehemiah Oginni",
    timeline: "Immerse the Bay hackathon, November 13 to 15, 2026",
    skills
  },
  categories: ["XR / Spatial", "Interaction Design", "Engineering", "AI Systems"],
  tech: skills,
  tags: ["Android XR", "XREAL Aura", "Hackathon", "Music"],
  featured: true,
  homeOrder: 3,
  priority: 5,
  cardSize: "lg",
  status: "Completed",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "XR",
  thumbnail: cover,
  coverImage: cover,
  video: {
    src: `${mediaPath}/thumbnail-loop.mp4`,
    poster: cover,
    title: "Piano Pal overlay on a real keyboard, with hands in front of the guides"
  },
  links: [
    { label: "Devpost submission", href: "https://devpost.com/software/piano-pal", kind: "external" },
    { label: "Source on GitHub", href: "https://github.com/Draxidious/ImmerseTheBay2026", kind: "external" }
  ],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Piano Pal is an AR piano teacher that teaches you to play on your real piano. You wear XREAL Aura glasses in front of your piano, and the lesson appears where the sheet music would go. For beginners, the next key to press lights up on the keyboard, along with which finger should play it. The teacher gives you real-time feedback and asks you to repeat a section if you didn't play it well.",
        "We built it in 36 hours at Immerse the Bay 2026, Stanford's XR hackathon."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: `${mediaPath}/piano-pal-demo.mp4`,
            poster: `${mediaPath}/piano-pal-demo.jpg`,
            title: "One-minute walkthrough of Piano Pal on XREAL Aura",
            controls: true
          },
          caption: "A one-minute walkthrough through the glasses."
        }
      ]
    },
    {
      id: "problem-and-motivation",
      title: "Background",
      type: "text",
      body: [
        "I came up with the idea, and my team was Jordan Muniz, Canady Mitchem and Nehemiah Oginni. ManageXR's track at Immerse the Bay 2026 was about smart glasses, including screenless ones, and we decided to go for it. Jordan and I both had experience building on XREAL Aura, so we decided to build an app that would work screenless as well as with a display.",
        "Jordan plays the piano, and our first idea was Piano Demon Hunters, a game where you play the piano to fight off demons coming out of the walls. As we worked through it, we realized the piano part was worth building on its own, because it was a real problem that needed solving and it made the app an educational experience.",
        "So the question we ended up pitching was: what if you could take your piano teacher everywhere you go? Smart glasses like XREAL Aura or Mentra Live keep your real hands and the real keys in view, so the teacher can guide you through the notes with audio or visual feedback."
      ]
    },
    {
      id: "what-it-does",
      title: "Modes",
      type: "text",
      body: [
        "### Guided Lesson",
        "Guided Lesson is the traditional way of learning piano, through repetition, based on Jordan's experience and on how professional pianists talk about learning to play.",
        "Each new measure is taught right hand first, then left hand, then both, with a count-in and a tempo ladder of 50, 75 and 100 percent. Piano Pal tracks accuracy, timing, missed notes and hesitation, moves you on when you play it cleanly, and builds focused practice around the measures that keep tripping you up. If you turn on fingering, the finger that should play glows with its number and pulses when you press the key.",
        "Between attempts, a summary of the run goes to an AI coach, which explains in a sentence or two what went wrong or what to try next, for example that bar three dropped a note and should be played a little faster. Say \"Hey teacher\" and you can ask it questions, ask for a song's sheet music, or control the lesson by voice. The app judges your playing in a real-time loop and decides when you move on, and the coach runs on a slower loop next to it and explains how it went.",
        "### Free Play",
        "Free Play is for people who already know how to play and want to practice songs that are not part of a lesson. Nothing is graded. You get the sheet music for every song in the library and feedback on your playing while you practice.",
        "As you play, Piano Pal names the chords, including inversions, estimates the key you are in with a confidence level, checks how steady your rhythm is, and recognizes the opening of any song in its library even if you start it in a different key, so it can tell you that the melody you just played is Ode to Joy in C major. All of those musical facts are computed in code, and the coach only puts them into words, so what it says is based on what the app actually detected.",
        "Say \"Hey teacher, show me the music for Jingle Bells\" and the sheet appears, with the bar you are playing outlined as you go. For a song that has a lesson, \"teach me\" switches straight into Guided Lesson.",
        "Every song's sheet music is generated from its MIDI file. Nehemiah built the pipeline that turns each file into sheet music sized for the glasses and keeps track of where every bar sits, which is how the app outlines the bar you are playing. By the end of the weekend, the library had 37 songs.",
        "### Screenless mode",
        "With the visuals turned off, all the guidance is spoken, and the coach becomes a lot more talkative and descriptive. Saying \"visuals on\" brings the visuals back."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: `${mediaPath}/clip-score.mp4`,
            poster: `${mediaPath}/clip-score-poster.jpg`,
            alt: "A floating score above the piano counting in, then telling you to play",
            width: 1280,
            height: 720
          },
          caption: "A lesson counting you in."
        },
        {
          afterParagraph: 3,
          media: {
            kind: "video",
            src: `${mediaPath}/clip-keys.mp4`,
            poster: `${mediaPath}/clip-keys-poster.jpg`,
            alt: "Hands playing the real piano with blue key outlines and finger cues showing through the glasses",
            width: 1280,
            height: 720
          },
          caption: "Key and finger cues on the real piano."
        },
        {
          afterParagraph: 4,
          media: {
            kind: "video",
            src: `${mediaPath}/clip-coach.mp4`,
            poster: `${mediaPath}/clip-coach-poster.jpg`,
            alt: "The coach's feedback after a run, with measures marked green and orange on the score",
            width: 1280,
            height: 720
          },
          caption: "The coach after a run."
        },
        {
          afterParagraph: 4,
          media: {
            kind: "image",
            src: `${mediaPath}/realtime-vs-coach-loop.png`,
            alt: "Diagram separating the real-time performance loop from the slower coaching loop",
            width: 2256,
            height: 1012
          },
          caption: "The real-time loop that judges your playing, and the slower coaching loop."
        },
        {
          afterParagraph: 7,
          media: {
            kind: "video",
            src: `${mediaPath}/clip-recognize.mp4`,
            poster: `${mediaPath}/clip-recognize-poster.jpg`,
            alt: "Piano Pal recognizing Ode to Joy and outlining the bar being played",
            width: 1280,
            height: 720
          },
          caption: "Recognizing Ode to Joy in Free Play."
        }
      ]
    },
    {
      id: "how-we-built-it",
      title: "Building it in 36 hours",
      type: "text",
      body: [
        "We split the app into layers so four people could build at once and meet in one shared Unity scene running on the Aura puck.",
        "Jordan built the bridge to the piano over USB MIDI, the real-time evaluator, the sheet display, the lesson flow, and the audio-clock scheduling that keeps the count-in steady when the frame rate dips. Canady built the conversational coach, the speech and \"Hey teacher\" interaction, the teaching policies for when the coach speaks and how much it says, and the Free Play analysis. Nehemiah built the song library and the pipeline that turns MIDI into engraved sheet strips, the coach orb that shows when it is listening, thinking or speaking, and the first version of the menu.",
        "I worked on getting the 88-key overlay to snap onto the real piano, which was a real challenge, and on the interaction design and user experience. That meant designing the hand-tracked ring menu on the back of your left hand, and making the guides work with your real hands, so your fingers hide the keys behind them and the fingering cues land on the finger that should play.",

        "### Making the overlay land on a real piano",
        "Letting the user outline the piano by pinching its two end keys was a quick solution, but not the most accurate one. Since Reframed, my thesis project, already uses image recognition to anchor things to real objects, I moved setup to two small printed markers behind the lowest and highest keys, with pinching as the fallback. In one test the scan locked in about six seconds."
      ],
      inlineMedia: [
        {
          afterParagraph: 3,
          media: {
            kind: "video",
            src: `${mediaPath}/clip-menu.mp4`,
            poster: `${mediaPath}/clip-menu-poster.jpg`,
            alt: "Opening the hand-tracked ring menu on the back of the left hand",
            width: 1280,
            height: 720
          },
          caption: "The hand-tracked ring menu."
        },
        {
          afterParagraph: 5,
          media: {
            kind: "video",
            src: `${mediaPath}/clip-calibrate.mp4`,
            poster: `${mediaPath}/clip-calibrate-poster.jpg`,
            alt: "The key overlay locking onto the piano after the glasses find a printed marker",
            width: 1280,
            height: 720
          },
          caption: "The overlay locking on from a printed marker."
        }
      ]
    },
    {
      id: "at-the-demo",
      title: "At the demo",
      type: "text",
      body: [
        "Other hackers, the judges and Jordan's friends who play piano sat down, put on the glasses and were picking up Für Elise really quickly. A lot of them said it was something they could actually use, and that they actually learned from it.",
        "The whole weekend was an incredibly enriching experience, and I learned so much. The other teams were incredible, and it was a chance to meet so many people in the space and get a lot of work done."
      ]
    }
  ]
};
