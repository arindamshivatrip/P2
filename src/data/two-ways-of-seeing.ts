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
  subtitle:
    "A video project where I pulled a year of photos off my phone and my camera to find out whether the camera I reach for changes what I pay attention to.",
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
  visible: true,
  themeKey: "Data",
  thumbnail: cover,
  coverImage: cover,
  youtube: {
    id: "AS6bVvBwJpY",
    title: "Two Ways of Seeing: a year of photos from two cameras"
  },
  relatedLinks: [
    { label: "Hiroshi Sugimoto, Theaters", href: "https://fraenkelgallery.com/portfolios/theaters" }
  ],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "This was my mid-semester project for INST760, Data Visualization, called the Data-Driven Vlog. The brief was to pick something about my own life I was genuinely curious about, collect data on it, and take it through the whole visualization process (plan, collect, explore, visualize, narrate and produce) into a short video essay that goes beyond presenting charts. I worked on it for about seven weeks, from the project plan in early September to the final cut on October 21.",
        "The question came from something I do every day. I carry my Pixel 9 everywhere and bring my Fujifilm X-T30 II on trips, and I had always assumed the two cameras made me shoot differently. I wanted to see whether the data agreed."
      ]
    },
    {
      id: "the-data",
      title: "The data",
      type: "text",
      body: [
        "I'm a photographer and also a bit of a data hoarder. I'm terrible at logging habits, so instead of starting a new one, I used the photos I already had, and this was a question that had been at the back of my mind for a while anyway. My photos go back to 2020, but there is such a thing as too much data, and a year felt like the right amount to work with.",
        "Using a Python script, I pulled the metadata from both cameras' photos and made the two sets line up. My camera's clock was stuck on Singapore time, so every timestamp had to be converted to local time. It also has no GPS, so each camera photo takes its location from the phone photo taken closest to it in time."
      ]
    },
    {
      id: "the-process",
      title: "The process",
      type: "text",
      body: [
        "My first concepts were a bar chart and a colour calendar, with one square per day filled in with that day's average photo colour. They were accurate, but they felt too obvious, and the calendar shrank every photo down to a tiny swatch. So I borrowed my aesthetics from photography and used them to build the visualizations instead.",
        "Instead of laying my year out on a timeline, I laid it out as rolls of film: every photo in order, 36 frames to a row, so each row is one roll. I drew it by hand first and then built it from my real photos. It showed the pace of each camera really well (65 rolls for the phone and 34 for the camera, with 11 of those in a single November), but at that size the frames read more like texture than photos. For the video I kept the idea and changed the scale, sending one photo per roll along the strips and then zooming out to compare the length of my year of film with the IMAX print of The Odyssey.",
        "The eyes started as a hand sketch too: one pair for every week, with the phone on the left and the camera on the right. The iris takes that week's average colour and the pupil opens wider the more I shot. To tell the two apart, the camera's iris is drawn as a bladed aperture, and its eye stays shut in the weeks I didn't use it. Once I built all 61 weeks, small differences in pupil size were hard to compare, so in the video the width of the eye carries the photo count instead, the phone's eye never fully closes, and I explain one pair before the whole grid fills in.",
        "The drum score came from thinking about rhythm. I wrote the year out as drum notation, one bar per week and one beat per day, with the phone as the hi-hat and the camera as the kick drum, and made an 84-second synth version of it. On its own it had no colour and needed some music literacy to read, so it grew into the video's soundtrack: each week also gets a chord based on its colour, and on screen it shows up as real sheet music. The first version was out of key, and the one I kept is in D major.",
        "The last idea came from Hiroshi Sugimoto's Theaters series, where he left the shutter open for an entire film so that the whole movie lands on one frame, along with slit-scan photography. I tried six ways of combining my own photos onto one frame (average, median, lighten, darken, time strips and shuffle) and kept the time strips and the weekly averages. That became the colour scene in the video, where each camera's photos pile into a running average. The true averages came out as a muddy beige for both cameras, so the animation pushes the colours to make the difference visible, and the final swatches show the real values."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/hand-sketch-film-rolls.jpg`,
            alt: "Hand-drawn sketch of four strips of film, each frame a simple mountain landscape",
            width: 1254,
            height: 823
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/sketch-rolls_of_film.jpg`,
            alt: "Every photo of the year laid out as contact sheets, one row per roll of film",
            width: 1800,
            height: 1220
          },
          caption: "My year on film, drawn by hand and then built from my real photos."
        },
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/hand-sketch-eyes.jpg`,
            alt: "Hand-drawn eyes labelled Pixel and Fuji for July and August 2025, with the Fuji eye closed in weeks it wasn't used",
            width: 1096,
            height: 299
          },
          caption: "The first sketch of the eyes, one pair per week."
        },
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/sketch-aperture_eyes.jpg`,
            alt: "61 pairs of eyes, one per week, with irises coloured by that week's photos",
            width: 1800,
            height: 1270
          },
          caption: "The eyes built from real data, before I moved the photo count from the pupil to the width of the eye."
        },
        {
          afterParagraph: 4,
          media: {
            kind: "image",
            src: `${mediaPath}/sketch-shutter_score.jpg`,
            alt: "The year written as drum sheet music, with the Pixel as hi-hat and the Fuji as kick drum",
            width: 1800,
            height: 1438
          },
          caption: "The first drum score, one bar per week."
        },
        {
          afterParagraph: 5,
          media: {
            kind: "image",
            src: `${mediaPath}/sketch-combining-methods.jpg`,
            alt: "Grid comparing six ways of combining photos onto one frame: average, median, lighten, darken, time strips and shuffle, for one outing, one week and a whole year",
            width: 1800,
            height: 1726
          },
          caption: "Six ways of putting many photos onto one frame, for one outing, one week and a whole year."
        }
      ]
    },
    {
      id: "image-classification",
      title: "Image classification on device",
      type: "text",
      body: [
        "To compare what each camera was actually pointed at, I needed to know what was in about 2,600 events (I counted shots taken within 3 seconds of each other as one event, since a burst is still one decision to take a photo). That was far too many to tag by hand, so I ran a vision model, Qwen3-VL through Ollama, on my laptop's GPU. It gave each photo a main subject out of ten categories, such as people, buildings, nature, objects, food and screenshots. Screenshots and front-camera selfies were tagged by rule, and the model handled the rest.",
        "To check the tags, I hand-labelled a random 100 photos in a small local web app without looking at the model's answers. It matched me on 79 of them, or 89 if its second choice counts, and it did about equally well on both cameras. Most of the misses were judgement calls, like a selfie with friends in it, or a street photo that is half road.",
        "For people, I used two small OpenCV models: YuNet to find faces and SFace to turn each face into an embedding, skipping faces under 40 pixels wide since those were mostly people far in the background. I grouped the faces with average linkage, so two groups only merged if their faces looked alike as a whole, not just one close pair.",
        "There was no ground truth for the face groups, so I checked them by hand in a local web page. I went through every group, named it, crossed out faces that did not belong, re-split the mixed groups at a stricter similarity threshold, and merged different spellings of the same name. Out of 2,065 faces, 35 turned out to be statues, posters, screens or the occasional cat, and 24 repeat faces I could not name stayed unnamed, so the count of named people is a floor rather than an exact total.",
        "All of this ran on my own laptop, and so did transcribing my voiceover with faster-whisper. These are personal photos of me and my friends, so I turned down a cheaper cloud model and kept everything local."
      ]
    },
    {
      id: "building",
      title: "Building the scenes",
      type: "text",
      body: [
        "I storyboarded 14 scenes first, using my own sketches traced in Procreate, with the Vox-style YouTube explainers from around 2018 as my reference. I kept the energy of those videos but kept the tone serious, so ideas like a fake sponsor gag and meme sound effects didn't make it in. The look I settled on was a warm paper texture with flat, bouncy motion, with yellow for the phone and blue for the camera throughout.",
        "Then I built the scenes one by one, working out the motion for each before building it. The motion graphics are React components in Remotion, which I wrote and rendered with Claude, and they read from the same data files as my analysis. While reviewing each scene I kept to a few rules: bouncy instead of sluggish, no blank openings, minimal text on screen, and photos big enough to actually see.",
        "I filmed the talking parts on my camera on a tripod at McKeldin Mall in the morning light, using my phone as a handheld mic, and graded and edited everything in DaVinci Resolve, with Aftersun as my reference for the grade."
      ]
    }
  ]
};
