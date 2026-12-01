import type { Project } from "@/types/project";

const mediaPath = "/images/projects/piano-pal";
const cover = `${mediaPath}/thumbnail-poster.jpg`;
const skills = ["Unity", "C#", "Android XR", "OpenXR", "ArUco markers", "Hand tracking", "Interaction design"];

export const pianoPal: Project = {
  id: "piano-pal",
  slug: "piano-pal",
  title: "Piano Pal",
  subtitle: "Can AR glasses teach piano without hiding the piano?",
  oneLiner:
    "An AR piano teacher for XREAL Aura that locks onto a real keyboard, lights up the next key and finger, and coaches you between attempts. Built at Immerse the Bay 2026.",
  summary:
    "Piano Pal is a four-person Immerse the Bay 2026 project for XREAL Aura and a real Yamaha P71. I came up with the idea and built the overlay and calibration that lock the virtual keyboard onto the physical one, along with hand occlusion, fingering cues and the hand-tracked menu.",
  section: "work",
  visibility: "public",
  entryType: "hackathon",
  projectTypeLine: "Android XR App • Hackathon Project",
  role: "Original concept, overlay and calibration, XR interaction",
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
    role: "Original concept, overlay and calibration, XR interaction",
    team: "Arindam Tripathi, Jordan Muniz, Canady Mitchem, and Nehemiah Oginni",
    timeline: "Immerse the Bay hackathon, November 13 to 15, 2026",
    skills
  },
  categories: ["XR / Spatial", "Interaction Design", "Engineering", "AI Systems"],
  tech: skills,
  tags: ["Android XR", "XREAL Aura", "Hackathon", "Music"],
  featured: false,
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
        "Piano Pal is an AR piano teacher for XREAL Aura glasses. It locks a virtual keyboard onto a real Yamaha P71, shows which key to press and which finger to use, listens to what you play over MIDI, and gives spoken coaching between attempts. Jordan Muniz, Canady Mitchem, Nehemiah Oginni and I built it in 36 hours at Immerse the Bay 2026 at Stanford.",
        "The idea was mine, and so was the part that makes it feel like it belongs on the piano: the overlay and the calibration that put it in the right place, plus hand occlusion, fingering cues and the hand-tracked menu."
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
          caption: "One-minute walkthrough recorded through the glasses: calibration, guided lesson, coaching and Free Play."
        }
      ]
    },
    {
      id: "problem-and-motivation",
      title: "What were we trying to solve?",
      type: "text",
      body: [
        "Learning from a screen pulls your eyes away from the instrument. You read a note on a tablet, look down to find the key, look back up, and lose your place.",
        "Optical see-through glasses let us keep the real piano and your real hands in view while placing the score above the keys and the next key right on the keyboard. The goal was to connect three things a learner usually has to translate in their head: the note on the page, the physical key, and the finger that should press it."
      ]
    },
    {
      id: "calibration",
      title: "How did the overlay find the piano?",
      type: "text",
      body: [
        "Reframed, my thesis project, already uses image recognition to anchor content to real objects, so markers felt like a natural direction. Getting there took several rounds.",
        "### From two pinches to four",
        "Because keyboard geometry is standard, the 88-key overlay can be generated directly once you know where the ends are. The first version asked you to pinch the two end keys. In testing, one bad pinch pair saved a scale of 0.05 and nearly reversed the keyboard, and a stray pinch in mid-air could overwrite a good fit. Moving to four pinches, two at each end and one hand at a time, let the app fit the depth and tilt of the keys as well as the span, and span and order checks caught the bad pairs. Device logs also showed that people read \"front\" and \"back\" differently, so the prompts became \"far\" and \"near\" and the app accepts either order.",
        "### Then printed markers",
        "Pinching four points is slow, so I moved the main path to two printed 33 mm ArUco markers placed behind the lowest and highest keys. The app waits for at least 30 steady samples over 1.2 seconds within 10 mm, rejects any fit whose span falls outside 1.18 to 1.32 m, and keeps the keyboard hidden while scanning so it cannot cover the lock cue. In one run on the glasses, a scan locked in about six seconds, and rescans moved the overlay by 8 to 16 mm, mostly at the high end. Pinching stays as the fallback if camera permission is denied, the tracker does not start, or no marker shows up within 45 seconds.",
        "I also tried custom markers so nobody would have to print anything, and recognizing both ends from an image of the whole piano. The custom markers did not work well, and there was no time left to chase the whole-piano version."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "image",
            src: `${mediaPath}/still-calibrate.jpg`,
            alt: "A printed ArUco marker taped behind the end of a Yamaha keyboard, seen through the glasses",
            width: 1600,
            height: 900
          },
          caption: "A printed marker behind the end key, which the glasses lock onto during calibration."
        },
        {
          afterParagraph: 5,
          media: {
            kind: "image",
            src: `${mediaPath}/calibration-flow.png`,
            alt: "Flow diagram of calibration: lock the left marker, lock the right marker, fit with saved offsets, or fall back to four pinches",
            width: 2256,
            height: 808
          },
          caption: "Markers first, with the four-pinch fit as the fallback."
        }
      ]
    },
    {
      id: "readability",
      title: "What made the overlay readable on Aura?",
      type: "text",
      body: [
        "Aura's display is additive, so dark colors disappear and dim ones barely register against a real room. My first idle keys were nearly invisible. Bright outlines for every key and filled highlights for the target key worked far better, and the score uses standard dark notation on a bright strip so it reads like real sheet music.",
        "The other problem was that virtual keys drew on top of your fingers, which makes it hard to tell where your hand actually is. I added a depth-only tracked hand mesh so the real hand hides the guides behind it. A soft-mask version and a depth-map approach were both slower or blurrier at finger scale, so I set them aside.",
        "Fingering shows a number on the fingertip that should play, a badge on the key, and a short pulse when you press it. It is off by default each launch, with a one-time explanation the first time you turn it on."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/still-keys.jpg`,
            alt: "Blue outlines of the virtual keyboard aligned with the real keys of the piano",
            width: 1600,
            height: 900
          },
          caption: "Bright outlines read on an additive display; the target key fills in."
        }
      ]
    },
    {
      id: "controls",
      title: "How do you control it with your hands on the keys?",
      type: "text",
      body: [
        "Nehemiah built the first radial menu, which opened from a dot on the left hand. I rebuilt it to follow the back of the left hand, so you poke it with your right index finger, pull back, and poke an action. Restart and recalibrate ask for a second confirmation so a stray touch cannot throw away a good fit.",
        "We tried right-index swipes first. On the glasses they opened the confirmation but did not reliably register the choice, so I moved to direct pokes. They worked much better, although a finger can still pass through a button without the touch registering, which is why clear feedback on every press matters so much."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/still-menu.jpg`,
            alt: "Hand-tracked radial menu with Free Play, Restart Lesson and Recalibrate Piano buttons floating over the back of the left hand",
            width: 1600,
            height: 900
          },
          caption: "The wrist menu, poked with the other hand's index finger."
        }
      ]
    },
    {
      id: "the-lesson",
      title: "How does a lesson work?",
      type: "text",
      body: [
        "Jordan built the MIDI connection, the real-time evaluator, the sheet display and the lesson flow. Each new measure is taught right hand, then left hand, then both, with a count-in and a tempo ladder of 50, 75 and 100 percent. To pass, you need at least 90 percent correct on the first try, within 15 percent of the target tempo, and no problem measures; three misses step the tempo down.",
        "Canady built the voice coach, the curriculum and Free Play. Between attempts, a summary of the run goes to the coach, which explains what went wrong or suggests what to try next, while the score and the app stay in charge of the notes and the progression. Nehemiah built the song database, the MIDI import that generates the sheet strips, and the coach orb that shows when it is listening, thinking or speaking.",
        "The loop that judges your playing in real time is separate from the coach, and the lesson carries on with built-in feedback if the cloud coach is unavailable."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/still-coach.jpg`,
            alt: "Floating score with measures colored green and orange to show which ones need work",
            width: 1600,
            height: 900
          },
          caption: "The score marks measures that need another pass."
        },
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/realtime-vs-coach-loop.png`,
            alt: "Diagram separating the real-time performance loop from the slower coaching loop",
            width: 2256,
            height: 1012
          },
          caption: "The performance loop runs on its own; coaching happens between attempts."
        }
      ]
    },
    {
      id: "judging",
      title: "What happened at judging?",
      type: "text",
      body: [
        "The judges saw the whole thing live, end to end, with our video looping beside the table. The one hiccup was calibration. I am taller than the person who was running our demos, and the scan got stuck on the second marker for him. I asked him to stand up, it picked up, and the lesson ran from there. The judges were surprised by how well it worked."
      ]
    },
    {
      id: "reflection",
      title: "Reflection",
      type: "reflection",
      body: [
        "The judging moment taught me more than any of my own tests. Most of our calibration testing had been done by the people who built it, and the setup needs to work for whoever sits at the piano. If I took it further, I would test acquisition across different heights, seating and lighting, try a printed mounting template so the markers always land in the same place, and come back to whole-piano recognition with a proper baseline."
      ]
    }
  ]
};
