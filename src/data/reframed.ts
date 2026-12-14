import type { Project } from "@/types/project";

const mediaPath = "/images/projects/reframed-passthrough-ar";
const skills = ["Unity", "C#", "OpenCV", "Meta XR SDK", "Passthrough AR", "Image tracking", "Interaction design"];

export const reframed: Project = {
  id: "reframed-passthrough-ar",
  slug: "reframed-passthrough-ar",
  title: "Reframed",
  subtitle: "A passthrough AR treasure hunt through five classic paintings, on Quest 3.",
  oneLiner:
    "A Quest 3 passthrough AR experience where printed paintings come alive and turn into a riddle hunt: cut the hidden object out of the painting, and it becomes something you can carry.",
  summary:
    "Reframed recognizes printed paintings on easels with on-device computer vision, plays an animated version of each one on top of the print, and turns the room into a riddle hunt. I built it solo through UMD's New Works Incubator, showed it at NextNOW Fest, and it is the basis of my master's thesis.",
  section: "work",
  visibility: "public",
  entryType: "project",
  projectTypeLine: "Passthrough AR • Quest 3",
  role: "Solo developer and designer",
  contributionTag: "M.S. Thesis",
  meta: {
    org: "University of Maryland, New Works Incubator",
    teamType: "solo",
    year: "2026",
    sortDate: "2026-03-01",
    dateRange: "Mar 2026 – Oct 2026",
    location: "College Park, MD"
  },
  detailMetadata: {
    role: "Solo developer and designer",
    team: "Solo, through UMD's New Works Incubator. Thesis advised by Dr. Elizabeth Bonsignore and Dr. Ming Lin",
    timeline: "March to October 2026. Shown at NextNOW Fest (September 10 to 11, 2026), Henson Mania and SVVR #103 (October 29, 2026)",
    skills
  },
  categories: ["XR / Spatial", "Engineering", "Interaction Design"],
  tech: ["Unity", "C#", "OpenCV", "Meta XR SDK"],
  tags: ["Quest 3", "Passthrough AR", "Computer Vision"],
  featured: true,
  homeOrder: 1,
  priority: 2,
  cardSize: "md",
  status: "Completed",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "XR",
  thumbnail: `${mediaPath}/reframed-cover-poster.jpg`,
  coverImage: `${mediaPath}/reframed-hero-poster.jpg`,
  video: {
    src: `${mediaPath}/reframed-hero.mp4`,
    poster: `${mediaPath}/reframed-hero-poster.jpg`,
    title: "Through the headset: Wheat Field with Cypresses is recognized, the cypress is cut out, and Mount Fuji becomes a 3D object",
    natural: true
  },
  // Stylized animated cover for the home card and the /work hover panel: the Great Wave animation on a
  // gallery wall with a museum label, Fuji cut out and lifted off the print. The case study opens on the real clip above.
  previewVideo: {
    src: `${mediaPath}/reframed-cover.mp4`,
    poster: `${mediaPath}/reframed-cover-poster.jpg`,
    title: "Reframed cover: the Great Wave on a gallery wall, with Mount Fuji cut out and lifted off the print"
  },
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Reframed is a passthrough AR experience for Meta Quest 3. You walk into a room with five prints of paintings, and when the headset recognizes one, it overlays an animated reinterpretation of the painting, so it looks like the painting came to life and started moving. It also adds a plaque underneath with more information about the piece.",
        "Once a user has identified all five paintings, it unlocks a treasure hunt, where a riddle points you to an object hidden in one of them. You cut it out with a pair of scissors, check it with a magic wand, and if you got it right, it turns into a 3D object that you carry to a mission zone for a star. There are five of these puzzles, one for each painting."
      ]
    },
    {
      id: "background",
      title: "Background",
      type: "text",
      body: [
        "Reframed started as Frames That Speak, an idea I had for my Advances in XR course (CMSC 731). The original idea was always an interactive story that also teaches you something, so it grew from animated paintings into a riddle hunt through them.",
        "I kept building it through UMD's New Works Incubator and showed it at NextNOW Fest and Henson Mania, with pretty much the same version at both. In October I took it to SVVR #103, the Silicon Valley Virtual Reality meetup in Mountain View, as an XR demo while I was out there for Android Dev Summit. It is the basis of my master's thesis, and the inspiration behind it. My thesis is advised by Dr. Elizabeth Bonsignore from HCI and Dr. Ming Lin from Computer Science.",
        "The five paintings come from The Met's Open Access collection, because they have a pretty large collection of open artwork: Hokusai's Great Wave, Van Gogh's Wheat Field with Cypresses, Moreau's Oedipus and the Sphinx, a Greek terracotta funerary plaque, and Watteau's Mezzetin."
      ]
    },
    {
      id: "the-experience",
      title: "The Reframed experience",
      type: "text",
      body: [
        "### Setting up",
        "Each session started with the user looking at a printed marker on the floor. The headset uses the marker as a point of origin and places everything that isn't tracked, like the mission zone and the trash can, relative to it, so those objects don't end up in different places depending on where the user happens to be looking when it starts.",
        "It was also the most finicky part of the whole application, and it ended up making people look at the marker instead of experiencing the paintings. So after Henson Mania I dropped it, and at SVVR it ran without the marker. Now you stand where you want to start and press Start, and the experience lays itself out around you.",
        "### Finding the paintings",
        "The hunt opens by asking you to look at each of the five paintings, with a counter that goes from red to green as you find them. Each painting comes alive as you look at it, and gets a museum plaque underneath. By interacting with the plaque, a user can read more about the artwork.",
        "The plaques are there to give more information, the way a label would in a museum. At the show, though, the text was a little small, and on the larger prints the plaque ended up too low, so people had to physically squat to read it, which is not the best.",
        "### The hunt",
        "Once all five paintings have been unlocked, a pair of scissors and a magic wand appear by your waist, along with a green mission zone with a riddle above it, and a trash can. Each riddle points to an object in one of the paintings: Mount Fuji, the cypress, Oedipus's spear, one of the horses pulling the chariot, and Mezzetin's guitar.",
        "Each painting is a flat video. When you trace around something with the scissors beam, that piece gets cut out, frozen, and pushed out on top of the painting, where you can grab it.",
        "Boop the cut with the wand, and if it actually contains the object, it turns into a small 3D model of it. If it doesn't, or if you just cut out most of the painting, the wand tells you, and the piece can go in the trash.",
        "Carry the object into the mission zone to earn a star and get the next riddle. The controllers vibrate when the beam touches a painting, when the wand checks a piece and when something goes into the trash."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: `${mediaPath}/setup-floor-marker.mp4`,
            poster: `${mediaPath}/setup-floor-marker-poster.jpg`,
            alt: "Through the headset, a printed floor marker turns green, then a gold frame menu says you are on the marker and can press Start",
            width: 1280,
            height: 720
          },
          caption: "Setting up on the floor marker."
        },
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/room-floor-marker.jpg`,
            alt: "Arindam points a headset-wearing visitor toward a printed marker on the floor."
          },
          caption: "Pointing a visitor to the floor marker at NextNOW Fest."
        },
        {
          afterParagraph: 6,
          media: {
            kind: "video",
            src: `${mediaPath}/discovery-plaque.mp4`,
            poster: `${mediaPath}/discovery-plaque-poster.jpg`,
            alt: "Wheat Field with Cypresses gets a green outline as the headset recognizes it, then the view drops to the plaque below it",
            width: 1280,
            height: 720
          },
          caption: "Finding a painting, and its plaque."
        },
        {
          afterParagraph: 9,
          media: {
            kind: "video",
            src: `${mediaPath}/guitar-slice.mp4`,
            poster: `${mediaPath}/guitar-slice-poster.jpg`,
            alt: "The scissors beam traces around Mezzetin's guitar, and the cut-out piece pops out in front of the painting",
            width: 1280,
            height: 720
          },
          caption: "Cutting the guitar out of Mezzetin."
        },
        {
          afterParagraph: 10,
          media: {
            kind: "video",
            src: `${mediaPath}/cut-to-fuji.mp4`,
            poster: `${mediaPath}/cut-to-fuji-poster.jpg`,
            alt: "A piece cut from the Great Wave is touched with the wand and turns into a 3D Mount Fuji",
            width: 1280,
            height: 720
          },
          caption: "A cut from the Great Wave becoming Mount Fuji."
        },
        {
          afterParagraph: 11,
          media: {
            kind: "video",
            src: `${mediaPath}/mission-star.mp4`,
            poster: `${mediaPath}/mission-star-poster.jpg`,
            alt: "Mount Fuji is carried into the green mission zone, a star appears and the next riddle shows",
            width: 1280,
            height: 720
          },
          secondaryMedia: {
            kind: "video",
            src: `${mediaPath}/finish.mp4`,
            poster: `${mediaPath}/finish-poster.jpg`,
            alt: "Five stars and a You did it message with a Restart button",
            width: 1280,
            height: 720
          },
          caption: "A star in the mission zone, and the end of the hunt."
        }
      ]
    },
    {
      id: "recognizing-the-paintings",
      title: "Recognizing the paintings",
      type: "reframed-recognition",
      body: [
        "Reframed uses the Quest 3's passthrough camera. I wrote a small Android plugin with OpenCV that matches camera frames against the five paintings using ORB features, then works out where each print is and how it's angled with a homography and a PnP solve. Matching takes a few hundred milliseconds a frame, which froze the videos when it ran on the main thread, so it runs on a background thread.",
        "Once a painting is found, its four corners are raycast onto the headset's depth map of the room and fitted to a plane, which gives the overlay the print's real size and angle on the easel. Then the anchor freezes, so the painting stays put as you walk around it instead of jittering with every new detection.",
        "The Quest can only decode a few videos at once, so only the paintings you are looking at play, and the one you looked at least recently pauses when it hits the limit.",
        "The wand doesn't use computer vision at all. I marked where each object sits in each painting ahead of time, and the wand compares the shape of your cut against that region in the painting's own coordinates, so it doesn't matter how the piece was turned or carried before you touched it. It checks that you got the object, that the cut is mostly the object, and that you didn't just cut out the whole painting."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: `${mediaPath}/wave-overlay-activation.mp4`,
            poster: `${mediaPath}/wave-overlay-activation-poster.jpg`,
            alt: "The printed Great Wave is recognized in the headset and its animated version locks onto the print",
            width: 1280,
            height: 720
          },
          caption: "The Great Wave locking onto the print."
        }
      ]
    },
    {
      id: "showing-it",
      title: "Showing it to people",
      type: "text",
      body: [
        "I showed Reframed at NextNOW Fest at the Clarice over two days, and more than 50 people tried it. Most visitors had tried VR at some point, but passthrough AR was new to almost everyone, and the excitement came from every age group. The one I won't forget is an older woman who waited in line with her husband for twenty minutes, visibly excited the whole time. When she finished, I told her I hoped the wait was worth it. She said, \"Oh, absolutely.\"",
        "People were also surprised by how much they could feel through the controllers. Haptics are really important in VR, because they give people the feeling of touch.",
        "Running it live taught me a few things that testing on my own didn't. Calibration is a pain at a live show, so setup has to be quick. The headset has to be easy to put on and take off, and there needs to be a clear pause menu and a restart, so the next person can get started right away. Ergonomics needs more thought than I gave it, like the plaques people had to squat to read. And motion sickness was much less of an issue than it is in VR, because people can still see the room around them.",
        "Having been around VR for a long time myself, it was also really nice to see just how much people enjoyed the experience as a whole."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "image",
            src: `${mediaPath}/room-installation.jpg`,
            alt: "Arindam guides a visitor wearing a Quest 3 headset past framed prints of the five artworks on easels."
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/room-observing.jpg`,
            alt: "Arindam watches a visitor in a Quest 3 headset move between the easels."
          },
          caption: "The installation at NextNOW Fest."
        }
      ]
    },
    {
      id: "where-it-stands",
      title: "Where it stands",
      type: "text",
      body: [
        "In its current form, Reframed is done. I've since ported it to a Pico headset and to XREAL Aura on Android XR, and I'm taking what I learned from it into my thesis, which is still a work in progress. Once I'm done with my degree and the thesis, I'd like to bring the idea to art exhibitions and galleries."
      ]
    },
    {
      id: "references",
      title: "References",
      type: "text",
      body: [
        "Katsushika Hokusai (ca. 1830–32). Under the Wave off Kanagawa (The Great Wave). The Metropolitan Museum of Art, JP10.",
        "Vincent van Gogh (1889). Wheat Field with Cypresses. The Metropolitan Museum of Art, 1993.132.",
        "Gustave Moreau (1864). Oedipus and the Sphinx. The Metropolitan Museum of Art, 21.134.1.",
        "Attic, Archaic (ca. 520–510 BCE). Terracotta funerary plaque. The Metropolitan Museum of Art, 54.11.5.",
        "Antoine Watteau (ca. 1718–20). Mezzetin. The Metropolitan Museum of Art, 34.138."
      ]
    }
  ]
};
