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
    "For INST760 Data Visualization I pulled 3,548 photos off my Pixel 9 and my Fujifilm X-T30 II to test whether the camera changes how I shoot. It mostly doesn't, and I told that as a data video where the music is built from my year of photos.",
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
  video: {
    src: `${mediaPath}/hero-eyes-loop.mp4`,
    poster: `${mediaPath}/hero-eyes-loop-poster.jpg`,
    title: "A pair of eyes for every week of the year, Pixel on the left and Fuji on the right"
  },
  heroCaption:
    "A pair of eyes for every week: the Pixel on the left and the Fuji on the right. The iris takes that week's colour, and the Fuji's eye stays shut in the weeks I didn't use it.",
  links: [{ label: "Watch the full video", href: "https://youtu.be/AS6bVvBwJpY", kind: "external" }],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "For the past year I have carried two cameras around: my Pixel 9, which is my everyday camera, and my Fujifilm X-T30 II, which mostly comes with me on trips. I always assumed they made me two different photographers, more instinctive on the phone and more deliberate on the Fuji, so for my data visualization class I pulled every photo off both devices and checked.",
        "After cleaning, that was 3,548 photos over 61 weeks, and the data said I was wrong. On the days I had both cameras on me, I pointed them at the same kinds of things four times out of five. What the camera changed was how much of my life got recorded, when, in what colours, and how many people ended up in the frame. I told this as a 7:44 video in the style of a YouTube explainer, and the music playing under the data section turns out to be built from the data."
      ]
    },
    {
      id: "the-data",
      title: "What was in the data?",
      type: "text",
      body: [
        "I picked this topic because photography is already a daily habit for me, so I could study something I do anyway instead of inventing a habit to log. I thought about going through my whole archive back to 2020, but that would have buried me in tagging, so I kept to a recent window plus a few weeks of new shooting. A Python script read every photo's EXIF data and computed its colour, which gave me 2,332 Pixel photos across 267 days and 1,216 Fuji photos across only 30.",
        "Most of the early work was making the two cameras comparable. The Fuji's clock is stuck on Singapore time, so I converted every Fuji photo using the time zone the Pixel recorded closest to it. The Fuji also has no GPS, so each Fuji photo borrowed its location from the nearest phone photo. 52 Fuji photos had been copied onto my phone, so I sorted by the camera model in the EXIF data instead of by folder, and I counted shots taken within 3 seconds of each other as one event, since a burst of five frames is still one decision to take a picture.",
        "The first round of charts showed the obvious split. The phone is a daily habit and the Fuji comes out for events, about 16 photos per outing against the phone's 2. What changed my question was the overlap: I used my phone on 29 of the 30 days I used the camera. Those days hold the place and the occasion constant, so any difference between the cameras on those days comes down to my own choices."
      ]
    },
    {
      id: "sketches",
      title: "Why not just make charts?",
      type: "text",
      body: [
        "My first sketches were a bar chart and a colour calendar, and in my opinion they were obvious and a bit boring. So I borrowed forms from photography itself: a year on film laid out as contact sheets, the year written as drum notation, a pair of eyes for every week, and every photo combined onto a single frame in the spirit of Hiroshi Sugimoto's long exposures. I drew the eyes and the film rolls by hand first, and the digital versions use my real photos and data.",
        "Each one showed something the calendar couldn't. The contact sheets made the pace visible, 65 rolls of film for the phone and 34 for the Fuji, with 11 Fuji rolls in November alone. The drum score made the rhythm audible, a hi-hat that ticks almost every day for the phone and a kick drum that stays silent for weeks and then lands in clusters around trips for the Fuji. Almost all of these ended up in the final video, and the score became its soundtrack."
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
        "When I wrote the story, I wanted to end on the idea that the best camera is the one you have on you, and that your eye matters more than the camera. My own numbers argued against that, because the two cameras behave very differently: 267 days against 30, warm against cool, and 87% of phone photos shot vertically. The ending could only hold if both cameras were pointed at the same things, so I had to actually test it before I could say it.",
        "That meant knowing what was in about 2,600 events, which was too many to tag by hand. I ran a vision model (Qwen3-VL through Ollama) on my own laptop's GPU and had it pick the main reason each photo was taken, out of ten categories such as people, buildings, nature, objects, food and screenshots. Before trusting it, I hand-labelled a random 100 events without seeing its answers, and it agreed with me 79% of the time, about equally on both cameras. For people, two small OpenCV models found faces and I named the groups myself.",
        "All of this ran locally, and later so did the transcription of my voiceover. These are personal photos of me and my friends, and I wanted them to stay on my laptop.",
        "The result saved the ending with a twist. Across the whole year, 71 of 100 photos find a match on the other camera, and on the 29 days I carried both it rises to 80. The one difference that holds is objects: about 9 in 100 phone photos are just things like a sign, a cup or a lamp I like, against fewer than 2 on the Fuji. So the story became that the camera decides how much of my life gets recorded, and my eye decides what I point it at."
      ],
      inlineMedia: [
        {
          afterParagraph: 4,
          media: {
            kind: "image",
            src: `${mediaPath}/subjects.jpg`,
            alt: "100 Pixel photos and 100 Fuji photos sorted by subject and paired up, showing 80 of 100 matching",
            width: 1600,
            height: 900
          },
          caption: "100 photos from each camera, sorted by subject and paired up. On the days I carried both, 80 of 100 find a match."
        }
      ]
    },
    {
      id: "scenes",
      title: "How did the sketches become scenes?",
      type: "text",
      body: [
        "I wanted the energy of a 2018 YouTube explainer while keeping it serious, so I cut the meme parts (no fake sponsor, no vine booms) and kept the look: warm paper textures, flat bouncy motion, section titles and one Cyclops joke. Every scene leads into the next. The film rolls turn into a scale joke, since my year is about a tenth of a mile of film against the 11-mile IMAX print of The Odyssey, The Odyssey brings in the Cyclops, and the Cyclops brings in the eyes.",
        "The calendar unfolds out of an iris and zooms into November, when I took the Fuji out seven times and shot almost 400 photos. For colour, I stacked each camera's photos into a running average, but the true averages came out a muddy beige that hid the difference, so the animation uses pushed colours and the true averages only appear in the final swatches.",
        "I built all the motion graphics as React components in Remotion, rendered straight from the same data files as my analysis, so a number on screen can't drift from the number in my tables. I set the colour code (yellow for the Pixel, blue for the Fuji) and a few rules I kept applying in review: bouncy over sluggish, no blank openings, minimal text, and photos big enough to actually see. For the prints at the end, I chose all 37 photos myself from a contact sheet."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "image",
            src: `${mediaPath}/rolls.jpg`,
            alt: "Bar comparing my year of film, 0.1 miles, with the 11-mile IMAX print of The Odyssey",
            width: 1600,
            height: 900
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/calendar.jpg`,
            alt: "Calendar zoomed into November, with 385 Fuji photos piled up beside it",
            width: 1600,
            height: 900
          },
          caption: "My year of film against The Odyssey's IMAX print, and the November burst on the calendar."
        },
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/colour.jpg`,
            alt: "Average colour swatches for each camera with sliders from cool to warm and dark to bright",
            width: 1600,
            height: 900
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/prints.jpg`,
            alt: "Photo prints dropped onto a table, with the last one landing large in front",
            width: 1600,
            height: 900
          },
          caption: "The phone sees a little warmer and brighter. The prints at the end were all picked by hand."
        }
      ]
    },
    {
      id: "music",
      title: "How is the music made from the data?",
      type: "text-bullets",
      body: [
        "The score was the part I most wanted to land. A Python script generates it from my photos, and it plays under the whole data section without explanation until near the end, so by the time I reveal it, people have been listening to my year for four minutes. I went through three versions and kept the upbeat one in D major. Each layer maps to one thing:"
      ],
      bullets: [
        "Hi-hat: every day I took a photo on my phone.",
        "Kick drum: every day I took a photo on the Fuji, so all 30 of them are in there.",
        "Chords: one per week, from that week's average colour. Warmer weeks get warmer chords and the coolest weeks go minor.",
        "Blips: one per day, pitched by time of day and louder the more I shot.",
        "Stereo: portrait photos sit in the left ear and landscape photos in the right.",
        "Bass: the one layer that isn't data, there to hold everything together."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "video",
            src: `${mediaPath}/music-reveal.mp4`,
            poster: `${mediaPath}/music-reveal-poster.jpg`,
            title: "The music reveal from Two Ways of Seeing",
            controls: true
          },
          caption: "The reveal, with sound. The score is engraved as real notation with Verovio, one 7/4 bar per week, and each stem is soloed in turn."
        }
      ]
    },
    {
      id: "filming",
      title: "How did I make it as a crew of one?",
      type: "text",
      body: [
        "I filmed the talking parts on the Fuji on a tripod at McKeldin Mall in the morning, since the library faces east, and held my Pixel like a handheld mic for clean audio. I graded it in the free version of DaVinci Resolve with Aftersun as my reference: a LUT per take to match exposure, bloom, a 35mm grain plate and a few warm light leaks. The history section runs public-domain films from 1929 to 1961 inside a film strip.",
        "The rough cut was 8:28 against a script of about five minutes, so I cut hard. The specs gag, both whip pans and three lines went, and when there was no time left to film the last shots, I replaced them with motion graphics. The final cut is 7:44. The music never stops; it only ducks under the talking parts."
      ]
    },
    {
      id: "working-with-claude",
      title: "How did I use AI on this?",
      type: "text",
      body: [
        "I used Claude throughout, and I kept a log of every decision so I could tell which ones were mine. I wrote the core text myself each time: I threw out its drafts of my project plan, my first storyboard and the story angles it offered. Claude's job was checking my work against the rubric, fact-checking every number in my script against my result files, and building the Remotion scenes, where my rule was that it walked me through each scene's plan and waited for my go before building anything. It also caught that my original ending contradicted my own data, which turned out to be the most useful thing it did.",
        "The privacy rule needed enforcing once. While building one scene, Claude copied about 200 photo thumbnails to its cloud workspace for previews, and I only found out when I asked why the scene was taking so long. The copies were deleted, and from then on everything was checked on my laptop. I also ran every heavy job, like renders and transcription, on my own machine, and once I started editing by hand, my DaVinci timeline became the master."
      ]
    },
    {
      id: "reflection",
      title: "Reflection",
      type: "reflection",
      body: [
        "I started this project sure that my Fuji made me a different kind of photographer, and the data said it just made me a photographer on different days. The cameras differ in rhythm, colour and how social they are (2.3 people per phone photo against 1.4 on the Fuji), but on the days I carried both, I mostly looked at the same things.",
        "The decision I care about most is that every photo stayed on my own laptop the whole way through, since these are pictures of my friends and me. It is also why running AI locally has become a real interest of mine since this project."
      ]
    }
  ]
};
