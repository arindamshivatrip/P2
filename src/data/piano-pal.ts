import type { Project } from "@/types/project";

const mediaPath = "/images/projects/piano-pal";
const cover = `${mediaPath}/thumbnail-poster.jpg`;
const skills = ["Unity", "C#", "Android XR", "OpenXR", "ArUco markers", "Hand tracking", "Interaction design"];

export const pianoPal: Project = {
  id: "piano-pal",
  slug: "piano-pal",
  title: "Piano Pal",
  subtitle: "What if you could take your piano teacher everywhere you go?",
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
        "Piano Pal is an AR piano teacher that lives on the instrument. You wear XREAL Aura glasses at a real Yamaha P71, and the lesson appears where your hands already are: a floating score above the keys, the next key lit up on the keyboard, the finger that should play it, and a coach you can talk to. The piano reports every note over MIDI, so the app knows exactly what you played and how close you were.",
        "I came up with the idea and built it with Jordan Muniz, Canady Mitchem and Nehemiah Oginni over 36 hours at Immerse the Bay 2026, Stanford's XR hackathon. Everyone who tried it, from other hackers to the judges, picked up Für Elise really quickly."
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
          caption: "One-minute walkthrough recorded through the glasses: setup, a guided lesson, coaching and Free Play."
        }
      ]
    },
    {
      id: "problem-and-motivation",
      title: "Why build a piano teacher into glasses?",
      type: "text",
      body: [
        "Most people learning on their own practice from a screen or a book. You read a note, look down to find the key, look back up, and lose your place, and nobody tells you that bar three keeps going wrong in the same spot. A teacher fixes that by sitting next to you, pointing at the keys, and noticing what you actually played, but a teacher is not there for every practice session.",
        "Optical see-through glasses let us put that kind of guidance on the real instrument. You keep seeing your own hands and the real keys, and the glasses add the parts a teacher would point at: the note on the page, the key it maps to, and the finger that should press it. With the piano reporting every note, the app can also notice what a teacher would notice and respond to it right away. That combination, real instrument, real hands, and feedback grounded in what you just played, is what we set out to build."
      ]
    },
    {
      id: "what-it-does",
      title: "What is a lesson like?",
      type: "text",
      body: [
        "### Guided Lesson",
        "Each new measure is taught right hand first, then left hand, then both, with a count-in and a tempo ladder of 50, 75 and 100 percent. Piano Pal tracks accuracy, timing, missed notes and hesitation, moves you on when you play it cleanly, and builds focused practice around the measures that keep tripping you up. If you turn on fingering, the finger that should play glows with its number and pulses when you press the key.",
        "### A coach that knows how you played",
        "Between attempts, a summary of the run goes to an AI coach, which explains in a sentence or two what went wrong or what to try next, for example that bar three dropped a note and should be played a little faster. Say \"Hey teacher\" and you can ask it questions, ask for a song's sheet music, or control the lesson by voice. The score and the app stay in charge of the notes and the progression, and the coach does the talking.",
        "### Without the visuals",
        "There is also a mode with the visuals turned off, where all the guidance is spoken, and saying \"visuals on\" brings them back."
      ],
      inlineMedia: [
        {
          afterParagraph: 4,
          media: {
            kind: "image",
            src: `${mediaPath}/still-coach.jpg`,
            alt: "Floating score with measures colored green and orange to show which ones need work, with tempo and accuracy feedback below",
            width: 1600,
            height: 900
          },
          caption: "After a run, the score marks the measures that need another pass."
        },
        {
          afterParagraph: 6,
          media: {
            kind: "image",
            src: `${mediaPath}/still-keys.jpg`,
            alt: "Blue outlines of the virtual keyboard aligned with the real keys of the piano",
            width: 1600,
            height: 900
          },
          caption: "The overlay sits on the real keys, and your real hands stay in front of it."
        }
      ]
    },
    {
      id: "free-play",
      title: "Why does Free Play matter?",
      type: "text",
      body: [
        "A guided lesson is great when you want to learn a specific piece, but a lot of time at the piano is not like that. You noodle, you try a chord you heard somewhere, you play the half of a song you remember. A teacher sitting next to you would still have something useful to say about all of that, and we wanted Piano Pal to keep being a teacher when you stop following a lesson.",
        "In Free Play nothing is graded. The keys you hold light up, and Piano Pal listens. It names the chords you play, including inversions, estimates the key you are in with a confidence level, checks how steady your rhythm is, and recognizes the opening of any song in its library even if you start it in a different key, so it can tell you that the melody you just played is Ode to Joy in C major. All of those musical facts are computed in code, and the coach only puts them into words, so it never has to guess what you played.",
        "Free Play is also where the app opens up beyond a single lesson. Say \"Hey teacher, show me the music for Jingle Bells\" and the sheet appears above the keys, with the bar you are playing outlined as you go. It follows you loosely, ignoring wrong notes and catching up after a few correct ones, because people exploring a song do not play it perfectly. For a song that has a lesson, \"teach me\" switches straight into Guided Lesson."
      ],
      inlineMedia: [
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/still-menu.jpg`,
            alt: "Hand-tracked radial menu with Free Play, Restart Lesson and Recalibrate Piano buttons floating over the back of the left hand",
            width: 1600,
            height: 900
          },
          caption: "Switching to Free Play from the hand-tracked menu."
        }
      ]
    },
    {
      id: "sheet-music",
      title: "Where does the sheet music come from?",
      type: "text",
      body: [
        "Every song in Piano Pal starts as data, not as a picture of a score. Nehemiah built the song library and the import that turns MIDI into that song data, and a pipeline that exports each song as MusicXML, engraves it with Verovio, and renders it as clean black-on-white strips sized for the glasses. The same pipeline records where every bar and note sits on the page and maps it back to the song data, which is what lets the app outline the bar you are playing and light the matching keys.",
        "That gave us 37 songs with sheet music, chord and song recognition, and one fully authored guided lesson in Für Elise by the end of the weekend. Because the pipeline goes from MIDI to engraved sheets and lesson data automatically, adding a song is mostly a matter of feeding it a file, which is what makes custom songs possible later."
      ]
    },
    {
      id: "how-we-built-it",
      title: "How did we build it in 36 hours?",
      type: "text",
      body: [
        "We split the app into layers so four people could build at once and meet in one shared Unity scene running on the Aura puck.",
        "Jordan built the bridge to the piano over USB MIDI, the real-time evaluator, the sheet display, the lesson flow, and the audio-clock scheduling that keeps the count-in steady when the frame rate dips. Canady built the conversational coach, the speech and \"Hey teacher\" interaction, the teaching policies for when the coach speaks and how much it says, and the Free Play analysis. Nehemiah built the song library and the pipeline that turns MIDI into engraved sheet strips, the coach orb that shows when it is listening, thinking or speaking, and the first version of the menu.",
        "I owned the spatial side: the 88-key overlay and getting it to sit on the real piano, the rendering that keeps it readable on Aura's see-through display, hand occlusion so your real fingers hide the guides behind them, the fingering cues, and the hand-tracked menu you poke on the back of your left hand.",
        "### Making the overlay land on a real piano",
        "Lining up a virtual keyboard with a real one turned out to be the hardest part of the build. Pinching the two end keys was quick but one bad pinch could flip or shrink the whole keyboard, and four pinches were more accurate but slow. Reframed, my thesis project, already uses image recognition to anchor things to real objects, so I moved setup to two small printed markers behind the lowest and highest keys, with a size check that rejects a bad lock and pinching as the fallback. In one test the scan locked in about six seconds."
      ],
      inlineMedia: [
        {
          afterParagraph: 5,
          media: {
            kind: "image",
            src: `${mediaPath}/still-calibrate.jpg`,
            alt: "A printed marker taped behind the end of a Yamaha keyboard, seen through the glasses",
            width: 1600,
            height: 900
          },
          caption: "A printed marker behind the end key, which the glasses lock onto during setup."
        },
        {
          afterParagraph: 5,
          media: {
            kind: "image",
            src: `${mediaPath}/realtime-vs-coach-loop.png`,
            alt: "Diagram separating the real-time performance loop from the slower coaching loop",
            width: 2256,
            height: 1012
          },
          caption: "The performance loop that judges your playing runs separately from the coach."
        }
      ]
    },
    {
      id: "judging",
      title: "How did people react?",
      type: "text",
      body: [
        "Everyone who tried it loved it. Other hackers, the judges, and Jordan's friends who play piano all sat down at the P71, put on the glasses, and were picking up Für Elise really quickly, following the lit keys and the coach instead of a sheet of paper. The judges were surprised by how well it worked.",
        "The judges saw it live, end to end, with our video looping beside the piano. Setup was the one hiccup: I am taller than the person who was running our demos, and the scan got stuck on the second marker for him. I asked him to stand up, it locked, and the lesson ran from there."
      ]
    },
    {
      id: "reflection",
      title: "Reflection",
      type: "reflection",
      body: [
        "What I am proudest of is that the whole loop works as one thing. You press a key, the glasses respond on the piano, the run is evaluated, the next round of practice adapts, and the coach talks about the exact bar you struggled with, all from the same musical context.",
        "If we kept going, the next step I care most about is custom songs: letting you bring the MIDI or sheet music for whatever you want to learn and having Piano Pal turn it into sheet strips, a guided lesson and Free Play recognition automatically. After that, connecting the full library to guided lessons, covering more fingering and notation, supporting other keyboards, and letting learners choose how much guidance they see. Judging also showed me that setup has to work for whoever sits at the piano, not just the people who built it, so I would test it with people of different heights and in different rooms before anything else."
      ]
    }
  ]
};
