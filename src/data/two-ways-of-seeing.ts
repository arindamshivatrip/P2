import type { Project } from "@/types/project";

const mediaPath = "/images/projects/two-ways-of-seeing";
const cover = `${mediaPath}/cover.jpg`;
const skills = [
  "Data visualization",
  "Python",
  "Local AI (Ollama, Qwen3-VL)",
  "OpenCV",
  "Remotion",
  "React",
  "TypeScript",
  "DaVinci Resolve",
  "Data sonification"
];

export const twoWaysOfSeeing: Project = {
  id: "two-ways-of-seeing",
  slug: "two-ways-of-seeing",
  title: "Two Ways of Seeing",
  subtitle: "Does the camera I reach for change what I pay attention to?",
  oneLiner:
    "A year of my photos from two cameras, turned into a 7:44 data video whose soundtrack is generated from the same photos.",
  summary:
    "For INST760 Data Visualization I pulled 3,548 photos off my Pixel 9 and my Fujifilm X-T30 II to test whether the camera changes how I shoot, and told the answer as a data video with a soundtrack built from the photos.",
  section: "experiments",
  visibility: "public",
  entryType: "course",
  projectTypeLine: "Course Project • Data Video",
  role: "Solo: data pipeline, analysis, visualization, script, filming and edit",
  meta: {
    org: "INST760 Data Visualization, University of Maryland",
    team: ["Arindam Tripathi"],
    teamType: "solo",
    year: "2026",
    sortDate: "2026-10-21",
    dateRange: "September to October 2026"
  },
  detailMetadata: {
    role: "Solo: data pipeline, analysis, visualization, script, filming and edit",
    team: "Solo, for INST760 Data Visualization with Prof. Keke Wu",
    timeline: "Fall 2026, September to October",
    skills
  },
  categories: ["Data", "Analytics", "AI Systems", "Interaction Design"],
  tech: skills,
  tags: ["Data visualization", "Photography", "Sonification", "Local AI", "Video"],
  featured: false,
  priority: 2,
  cardSize: "md",
  status: "Completed",
  caseStudyDepth: "full",
  detailTemplate: "structured",
  detailPage: { showStamp: false },
  visible: true,
  themeKey: "Data",
  thumbnail: cover,
  coverImage: cover,
  youtube: {
    id: "AS6bVvBwJpY",
    title: "Two Ways of Seeing: a year of photos from two cameras"
  },
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "For the past year I have carried two cameras around: my Pixel 9, which is my everyday camera, and my Fujifilm X-T30 II, which mostly comes with me on trips. I always assumed they made me two different photographers, so for my data visualization class I pulled all 3,548 photos off both and checked. The video above is the result, including what I found and how the music is built from the data.",
        "This page is about how I made it: cleaning a year of messy photo data, the forms I tried before the video, how I tested my own ending, and the calls I made while building and cutting it on my own."
      ]
    },
    {
      id: "the-data",
      title: "What did I have to fix in the data?",
      type: "text",
      body: [
        "I picked this topic because photography is already a daily habit for me, so I could study something I do anyway instead of inventing a habit to log. I thought about going through my whole archive back to 2020, but that would have buried me in tagging, so I kept to a recent window of 61 weeks plus a few weeks of new shooting.",
        "A Python script read every photo's EXIF data and computed its colour, and most of the early work was making the two cameras comparable. The Fuji's clock is stuck on Singapore time, so I converted every Fuji photo using the time zone the Pixel recorded closest to it. The Fuji has no GPS, so each Fuji photo borrowed its location from the nearest phone photo. 52 Fuji photos had been copied onto my phone, so I sorted by the camera model in the EXIF data instead of by folder. I also counted shots taken within 3 seconds of each other as one event, since a burst of five frames is still one decision to take a picture.",
        "I also stopped trying to recover why I took old photos. I can't honestly remember why I took a picture months ago, so I only logged intent for new photos, at the moment I took them."
      ]
    },
    {
      id: "sketches",
      title: "What did I try before the video?",
      type: "text",
      body: [
        "My first sketches were a bar chart and a colour calendar, and in my opinion they were obvious and a bit boring. So I borrowed forms from photography itself: a year on film laid out as contact sheets, the year written as drum notation, a pair of eyes for every week, and every photo combined onto a single frame in the spirit of Hiroshi Sugimoto's long exposures. I drew the eyes and the film rolls by hand first, and the digital versions use my real photos and data.",
        "Each one showed something the calendar couldn't, but none of them told the whole story on its own. A video could run them one after another and carry the drum score as actual sound, so almost all of them ended up in it, and the score became its soundtrack."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "image",
            src: `${mediaPath}/sketch-rolls_of_film.jpg`,
            alt: "Contact sheet sketch with every photo of the year laid out as rolls of film, one row per roll",
            width: 1800,
            height: 1220
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/sketch-shutter_score.jpg`,
            alt: "The year written as drum sheet music, with the Pixel as hi-hat and the Fuji as kick drum",
            width: 1800,
            height: 1438
          },
          caption: "Two of the sketches: my year on film, and my year as a drum score."
        },
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/sketch-aperture_eyes.jpg`,
            alt: "Sketch of 61 pairs of eyes, one per week, with irises coloured by that week's photos",
            width: 1800,
            height: 1270
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/sketch-year_on_one_frame.jpg`,
            alt: "Every photo of the year combined into single frames, one set per camera",
            width: 1800,
            height: 1306
          },
          caption: "A pair of eyes for every week, and a whole year combined onto one frame."
        }
      ]
    },
    {
      id: "testing-the-ending",
      title: "How did I check my own ending?",
      type: "text",
      body: [
        "I wanted to end on the idea that the best camera is the one you have on you, and that your eye matters more than the camera. My own numbers argued against that, because the two cameras behave very differently in how often, when and how they shoot. The ending could only hold if both cameras were pointed at the same things, so I had to actually test it before I could say it.",
        "That meant knowing what was in about 2,600 events, which was too many to tag by hand. I ran a vision model (Qwen3-VL through Ollama) on my laptop's GPU and had it pick the main reason each photo was taken, out of ten categories. Before trusting it, I hand-labelled a random 100 events in a small local web app without seeing its answers. It agreed with me 79% of the time and did about equally well on both cameras, so its mistakes don't favour one side. For people, two small OpenCV models found the faces and I named the groups myself."
      ]
    },
    {
      id: "local-only",
      title: "Why did everything run on my laptop?",
      type: "text",
      body: [
        "These are personal photos of me and my friends, and I wanted them to stay on my machine. A cheap cloud model was on the table for the tagging, and I said no. The same rule later covered my voice recordings, which I transcribed locally with faster-whisper.",
        "The rule needed enforcing once. While building one scene, Claude copied about 200 photo thumbnails to its cloud workspace for previews, and I only found out when I asked why the scene was taking so long. The copies were deleted, and from then on everything was checked on my laptop. Of everything in this project, that is the decision I care about most, and running AI locally has become a real interest of mine since."
      ]
    },
    {
      id: "building",
      title: "How did I build the scenes?",
      type: "text",
      body: [
        "I built all the motion graphics as React components in Remotion, rendered straight from the same data files as my analysis, so a number on screen can't drift from the number in my tables. I storyboarded 14 scenes first, with my own sketches traced in Procreate.",
        "For tone I wanted the energy of a 2018 YouTube explainer while keeping it serious. The full vlog kit was on the table, with a fake sponsor, vine booms and bloopers, and I cut all of it. I set a few rules that I kept applying in review: bouncy over sluggish, no blank openings, minimal text on screen, and photos big enough to actually see.",
        "Some calls were about honesty more than style. Each camera's true average colour came out a muddy beige that hid the difference, so the animation uses pushed colours and only the final swatches show the true averages. The music only plays under the data section, so I couldn't say it had been playing \"this whole time\". One stretch of the on-screen score had no Fuji days at all, so I borrowed real kick hits from a nearby week and noted where they came from instead of inventing notes. Photo choices stayed mine too: I rejected the first picks for the prints near the end and chose all 37 myself from a contact sheet."
      ]
    },
    {
      id: "filming",
      title: "How did I make it as a crew of one?",
      type: "text",
      body: [
        "I filmed the talking parts on the Fuji on a tripod at McKeldin Mall in the morning, since the library faces east, and held my Pixel like a handheld mic for clean audio instead of buying a wireless mic. I graded it in the free version of DaVinci Resolve with Aftersun as my reference, using a LUT per take to match exposure, a 35mm grain plate and a few warm light leaks.",
        "The rough cut was 8:28 against a script of about five minutes, so I cut hard. The specs gag, both whip pans and three lines went, and when there was no time left to film the last shots, I replaced them with motion graphics. The final cut is 7:44."
      ]
    },
    {
      id: "working-with-claude",
      title: "How did I use AI on this?",
      type: "text",
      body: [
        "I used Claude throughout, and I kept a log of every decision so I could tell which ones were mine. I wrote the core text myself each time and threw out its drafts of my project plan, my first storyboard and the story angles it offered. Claude's job was checking my work against the rubric, fact-checking every number in my script against my result files, and building the Remotion scenes, where my rule was that it walked me through each scene's plan and waited for my go before building anything.",
        "The most useful thing it did was point out that my original ending contradicted my own data. I also ran every heavy job, like renders and transcription, on my own machine, and once I started editing by hand, my DaVinci timeline became the master."
      ]
    },
    {
      id: "reflection",
      title: "Reflection",
      type: "reflection",
      body: [
        "I started this project sure that my Fuji made me a different kind of photographer, and I tested that assumption instead of building the video around it. When the data said I was mostly wrong, that became the story."
      ]
    }
  ]
};
