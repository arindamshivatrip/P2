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
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "A 7:44 data video in the style of a YouTube explainer, made for INST760 Data Visualization at UMD. Every chart in it is built from my own photos, and so is the soundtrack."
      ]
    },
    {
      id: "the-data",
      title: "The data",
      type: "text",
      body: [
        "I'm a photographer and also a bit of a data hoarder. I'm terrible at logging habits, so instead of starting a new one, I used the photos I already had, and this was a question that had been at the back of my mind for a while anyway. My photos go back to 2020, but that was far too much data for a few weeks of work, and a year felt like the right amount.",
        "Using a Python script, I pulled the metadata from both cameras' photos and made the two sets line up. My camera's clock was stuck on Singapore time, so every timestamp had to be converted to local time. It also has no GPS, so each camera photo takes its location from the phone photo taken closest to it in time."
      ]
    },
    {
      id: "the-process",
      title: "The process",
      type: "text",
      body: [
        "My first concepts were a bar chart and a colour calendar, which felt too obvious. So I borrowed forms from photography instead: my year laid out as rolls of film, the year written as a drum score, a pair of eyes for every week, and every photo stacked onto a single frame, after Hiroshi Sugimoto's long exposures.",
        "I drew the film rolls and the eyes by hand first, then built digital versions using my real photos and data. Most of these ended up in the video, and the drum score became the soundtrack."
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
            alt: "Digital version: every photo of the year laid out as contact sheets, one row per roll of film",
            width: 1800,
            height: 1220
          },
          caption: "My year on film, drawn by hand and then built from my real photos."
        },
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/hand-sketch-eyes.jpg`,
            alt: "Hand-drawn eyes labelled Pixel and Fuji for July and August 2025, with the Fuji eye closed in weeks it wasn't used",
            width: 1096,
            height: 299
          },
          caption: "The first sketch of the eyes: one pair per week, with the Fuji's eye shut when I didn't use it."
        },
        {
          afterParagraph: 2,
          media: {
            kind: "image",
            src: `${mediaPath}/sketch-aperture_eyes.jpg`,
            alt: "Digital version: 61 pairs of eyes, one per week, with irises coloured by that week's photos",
            width: 1800,
            height: 1270
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/sketch-shutter_score.jpg`,
            alt: "The year written as drum sheet music, with the Pixel as hi-hat and the Fuji as kick drum",
            width: 1800,
            height: 1438
          },
          caption: "The eyes built from real data, and the drum score that became the soundtrack."
        }
      ]
    },
    {
      id: "tagging",
      title: "Tagging the photos",
      type: "text",
      body: [
        "To compare what each camera was pointed at, I used a vision model (Qwen3-VL through Ollama) to tag every photo by subject, and OpenCV face detection with clustering to group the people in them, which I then named myself. I hand-labelled 100 photos to check the tags, and the model matched me on 79 of them.",
        "All of it ran locally on my laptop. These are personal photos of me and my friends, so I didn't want them going to a cloud service."
      ]
    },
    {
      id: "building",
      title: "Building the scenes",
      type: "text",
      body: [
        "I storyboarded the scenes first, using my own sketches, with the Vox-style YouTube explainers from around 2018 as my reference. Then I built them one by one, working out the motion for each. The motion graphics are React components in Remotion, which I wrote and rendered with Claude, and I cut everything together in DaVinci Resolve."
      ]
    }
  ]
};
