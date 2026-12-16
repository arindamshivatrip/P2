import type { Project, ProjectDetailSectionMedia } from "@/types/project";

const role = "3D Scanning & Fitment Software Intern";
const dateRange = "May 2026 – Aug 2026";
const tools = ["Python", "NumPy", "Open3D", "trimesh", "Blender", "Procreate", "Kotlin", "ARCore", "OpenCV", "COLMAP", "Ultimaker Cura"];
const mediaPath = "/images/projects/light-helmets";

const seatingCutaways = [
  {
    kind: "image",
    src: `${mediaPath}/seating-fit-sk2-geometry.webp`,
    alt: "Medium Tomahawk cutaway showing the shell, reference headform, and SK2 facemask",
    width: 760,
    height: 673
  },
  {
    kind: "image",
    src: `${mediaPath}/seating-fit-sk2-padding.webp`,
    alt: "The same Medium Tomahawk cutaway showing the modeled pads between the shell and headform",
    width: 760,
    height: 673
  },
  {
    kind: "video",
    src: `${mediaPath}/seating-fit-tilt-loop.mp4`,
    poster: `${mediaPath}/seating-fit-tilt-loop.webp`,
    alt: "Headform tilting from 25 degrees nose-up to 15 degrees nose-down and back, with the helmet and facemask held fixed",
    width: 760,
    height: 632
  }
] satisfies ProjectDetailSectionMedia[];

export const lightHelmets: Project = {
  id: "light-helmets-scan-to-fitment",
  slug: "light-helmets-scan-to-fitment",
  title: "Fitting Football Helmets with 3D Scans",
  subtitle: "I built an end-to-end fitment pipeline that turns player head scans into padding layouts the team can use to fit each helmet to the player.",
  oneLiner: "A 3D measurement pipeline that turns head and helmet scans into a candidate padding layout.",
  summary:
    "As the sole developer during my internship at LIGHT Helmets, I built a seven-stage pipeline for two helmet families and five shell sizes. It aligns head and helmet scans, measures the gaps at named pad locations, and generates a candidate pad-and-shim map with a record of the geometry checks.",
  section: "work",
  visibility: "public",
  entryType: "professional",
  projectTypeLine: "LIGHT Helmets · Internship",
  role,
  contributionTag: "Sole Developer",
  meta: {
    org: "LIGHT Helmets",
    teamType: "solo",
    year: "2026",
    sortDate: "2026-08-01",
    dateRange,
    location: "Carlsbad, CA (Remote)"
  },
  detailMetadata: {
    role,
    team: "LIGHT Helmets · sole developer",
    timeline: "May to August 2026",
    skills: ["3D mesh processing", "Pose search", "Measurement design", "Validation"]
  },
  categories: ["Engineering", "Data", "Mobile"],
  tech: tools,
  tags: ["3D Scanning", "Mesh Processing", "Fitment"],
  featured: true,
  priority: 4,
  cardSize: "md",
  status: "Case Study",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "Data",
  coverImage: `${mediaPath}/seating-fit-sk2-padding.webp`,
  coverAnimation: "light-helmets-pad-reveal",
  logoTile: {
    motion: "scan",
    src: "/images/logos/light-helmets.svg",
    alt: "LIGHT Helmets",
    wordmark: "LIGHT",
    background: "radial-gradient(circle at 50% 50%, #ffffff 0%, #f1f2f3 65%, #e4e7ea 100%)"
  },
  highlights: [
    "Built a seven-stage workflow for two helmet families and five shell sizes, from scan preparation through candidate fitment maps.",
    "Replaced a stalled coordinate-descent solver with a grid search over 52,052 poses. In one computational comparison, sampled points penetrating rigid geometry went from 141 to zero.",
    "Built a Kotlin and ARCore Depth prototype to explore capturing a head mesh on an Android phone."
  ],
  metrics: [
    { label: "Sampled points penetrating rigid geometry in one comparison", value: "141 → 0" },
    { label: "Poses evaluated in that comparison", value: "52,052" },
    { label: "Pipeline stages", value: "7" }
  ],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "During the summer of 2026, from May to August, I interned remotely with LIGHT Helmets. LIGHT makes lightweight, modular football helmets, and each one is fitted to the player's head by moving removable pads and thin spacers called shims around inside the liner.",
        "My job was to automate the step between scanning someone's head and fitting their helmet, which is currently done by hand with a lot of trial and error. I started by trying to build a head scanner that ran on an Android phone, so getting a head scan would be as simple as walking around someone with a phone, and then moved on to the fitting itself. I was the only developer on it, so I built the whole pipeline, from the raw scans through to a fitment map that says which pad and how many shims go at each spot inside the helmet."
      ]
    },
    {
      id: "background",
      title: "Background",
      type: "text",
      body: [
        "I was really excited when I came across the 3D scanning role at LIGHT Helmets, because it read like it had been written for someone coming from XR. It asked for Unity and Blender, among other things, and I'd already worked with 3D scanning in the XR Club. That ended up being a big part of why they thought I'd be a good fit, along with my background in XR and spatial computing. I went through two rounds of interviews, and by the end I really vibed with the team and their mission, which says a lot considering I had absolutely no background in football.",
        "Elite athletes could get a full 3D head scan as part of their fitting, and their equipment staff could adjust the pads and shims in the locker room. Parents ordering a youth helmet online started with a tape measure. They used their kid's head circumference to pick a shell size and adjusted the shims after trying the helmet on.",
        "LIGHT's helmets already had a reputation for build quality and safety. Getting the right fit also depended on the shape of the player's head. Two players can measure the same around the head and still need padding in different places. One Apache Lightning reviewer described following the sizing guide and still having trouble getting a good fit after adding pads and shims.",
        "LIGHT wanted ordering online to be as simple as scanning your kid's head with your phone and getting the right size. That's where I came in. I started by trying to get a usable scan from a phone, then built the part that figures out which pads and shims to start with inside the helmet.",
        "Working on a project that dealt with physical helmets and physical heads while I was remote was a bit of a challenge. The team, the helmets and the headforms were in Carlsbad and I was in College Park, so I used things like 3D printing to make it work, including printing my own copy of the reference headform."
      ]
    },
    {
      id: "android",
      title: "Trying different ways to scan a head",
      type: "text",
      body: [
        "The first step in building an end-to-end fitting workflow was bringing head scanning in-house. The team already used Scaniverse and wanted an app of their own that could get a usable 3D scan with just a smartphone. I didn't have access to a Mac or an iPhone, so I started with my Android phone.",
        "### Building the Android scanner",
        "I built the scanner in Kotlin using ARCore Depth. I used OpenCV and a marker of known size to locate the head and anchor the scan in physical space. As I walked around the head, ARCore tracked where the phone was. The app used that information to line up the depth frames and show which angles I still needed to capture, including above the crown.",
        "As I moved the phone, I combined the depth readings from different angles in a 128 × 128 × 128 grid with samples 5 mm apart. Each grid point kept an estimate of how far it was in front of or behind the surface, and each new reading helped refine that estimate. The surface is where the values cross zero. This is called a truncated signed distance field (TSDF).",
        "I used Marching Cubes in C++ to find those zero crossings along the edges of each grid cell and connect them into triangles. The app exported the result as an OBJ mesh so I could open it and inspect the geometry.",
        "### Reconstructing a head from video",
        "I also wanted to see what I could get from regular phone video without LiDAR, so I pulled 58 frames from a recording and ran them through COLMAP. It matched keypoints, the distinctive spots it could recognize across frames. It used RANSAC to test which matches agreed about how the camera moved. From the matches that held up, it estimated the camera positions and triangulated an initial set of 3D points. It then used the overlapping views to fill in more of the surface.",
        "I got a 3D model in about 35 minutes. With video alone, COLMAP had to infer the surface from the details it could match across frames. I needed a scan I could measure at each pad location, and I couldn't use that reconstruction to measure the gaps reliably. For the fitting tests, the team scanned the interns with a handheld Creality Ferret Pro."
      ],
      inlineIllustrations: [{ kind: "light-helmets-scanning", afterParagraph: 3 }]
    },
    {
      id: "pipeline",
      title: "The scan-to-fitment pipeline",
      type: "light-helmets-pipeline",
      body: [
        "My work was mostly in Blender and Python: Blender to look at the meshes and check things by eye, and Python scripts so every measurement could be repeated.",
        "Some of it only had to happen once. Each helmet shell and each head got prepared one time. The search loop is the part that runs every time, for every head in every helmet, and it's the part I went through the most iterations on."
      ]
    },
    {
      id: "scan-preparation",
      title: "Scan intake and mesh cleanup",
      type: "text",
      body: [
        "Because I was working remotely, I couldn't just pick up a helmet and measure it, so everything had to come from scans. The original scans of the helmets weren't available, so the team scanned them for me with a handheld Creality Ferret Pro, and cleaning those scans up was the first real job.",
        "I always kept the raw scan untouched and worked from a copy. Before changing anything, I checked the size, the loose pieces and the open edges, and cut a section through the shell to make sure the scan had picked up the liner and the round dents the pads leave in it. In my opinion that told me far more about a scan than whether the outside looked clean.",
        "The Medium Tomahawk came in as a clean model with its parts already separated, so most of the real cleanup started with the Tomahawk XL, which was a raw handheld scan. It had 3,849 open edges and a small floating fragment. I deleted the fragment, smoothed it lightly so the pad dents survived, and only filled the small holes. That left the vents, ear openings and face opening open, which I needed later to check how the head sat inside.",
        "The scanner had also fused the facemask to the shell. I compared a version with the mask and one without, and kept it in, since it sits outside the cavity and still matters when you check what the wearer can see.",
        "Messy geometry like this showed up in every scan, because that's just how handheld scanning is. On the XL, one example was a hole along the side of the jaw where the mesh had folded over itself. There was no clean edge to rebuild it from, so I left it alone and didn't measure from those faces."
      ]
    },
    {
      id: "station-definition",
      title: "Recognizing the pads",
      type: "light-helmets-stations",
      body: [
        "Whether a scan came in clean or messy, I needed to know what each pad was called and exactly where its base sat, since the base is where the rays get cast from. The fitment sheet had no numbering for the pads, so I came up with my own, and it worked really well. What kept tripping me up was reconciling the printed fitment sheet with the physical pad bases in the helmet. Because of perspective, the wearer's right ends up on the left side of the page, so matching the two was a bit tough.",
        "To find the bases, I painted them. Procreate lets you paint straight onto a 3D model, which is brilliant, so I exported the cleaned helmet, painted each pad base in its own color and brought the texture back. A color key then told me which faces of the mesh belonged to which pad."
      ]
    },
    {
      id: "reference-frame",
      title: "Coordinate frames and anatomical landmarks",
      type: "light-helmets-landmarks",
      body: [
        "The head and the helmet are two separate 3D models, so wearer left has to mean the same thing on the mesh, on the station labels and on the finished form. If an axis gets flipped, a measurement can end up on the wrong side of the helmet while everything still looks fine on screen.",
        "So I came up with a small set of landmarks for both. On the helmet, four markers sit on the top, the front and the two ear openings. On the reference headform, matching landmarks sit on the crown, the nose tip and the two ear canals. Lining those up gives a plausible first place for the head to sit. It might not be the right seat, but it's a good enough starting position for the search to find the real one.",
        "My first version got the front wrong. The helmet's front marker sat high on the shell and tipped the head in profile, so I rebuilt the frame around the ears and the top of the helmet instead."
      ]
    },
    {
      id: "seating",
      title: "Finding the best head position",
      type: "text",
      body: [
        "The landmarks gave me a good starting position. I'd never played football or even worn a football helmet, so I had to figure out what a good fit looked like. I looked through fit photos, tried a helmet on myself, and asked my supervisors what they looked for.",
        "I used what I learned to set the evaluation criteria for fitment. The ear canals should line up with the helmet openings, the wearer should be able to see through the facemask, and the pads and shims should be able to fill the gaps between the head and the liner. The head could only tilt so far and still meet those conditions.",
        "### Searching for a position",
        "I started with coordinate descent, which adjusts one variable at a time. It stalled on the first iteration. I switched to a four-axis grid search, holding the helmet fixed and evaluating combinations of side shift, forward and back position, height, and tilt. I could run the same measurements for every pose by moving the measurement points into the head's coordinate frame. In one comparison, I tested 52,052 positions and reduced the number of sampled points intersecting the rigid liner from 141 to zero.",
        "For the later Tomahawk XL study, I let the head tip up to 25 degrees nose-up or 15 degrees nose-down in the first broad pass. I limited side tilt and turn to four degrees in either direction. I spread 1,536 trial positions through that space, narrowed the list with a quick collision check and refined five promising groups. Then I nudged the finalists and checked for collisions again."
      ],
      inlineIllustrations: [
        { afterParagraph: 4, kind: "light-helmets-seating-search" }
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: seatingCutaways[0],
          gallery: seatingCutaways,
          galleryLayout: "grid",
          caption: "Medium Tomahawk with the SK2 facemask. The second cutaway shows the pads. The third illustrates the first XL search range, from 25° nose-up to 15° nose-down, with a level sightline."
        }
      ]
    },
    {
      id: "measuring",
      title: "Measuring the gap",
      type: "text",
      body: [
        "Once I had the optimal head position, I needed to choose a full pad or a half pad and decide how many shims to use at each pad base. I cast several rays from each base toward the head. The shortest hit showed where the pad had the least room.",
        "I used pressure-test data to account for how much the pad would compress when choosing the stack."
      ],
      inlineMedia: [
        {
          afterParagraph: 1,
          media: {
            kind: "image",
            src: `${mediaPath}/ray-field.webp`,
            alt: "Apache Lightning XL cutaway showing inward measurement rays in different colors by pad station",
            width: 1500,
            height: 1500
          },
          caption: "Measurement rays grouped by pad station on the Apache Lightning XL."
        }
      ],
      inlineIllustrations: [
        { afterParagraph: 2, kind: "light-helmets-gap-measurement" }
      ]
    },
    {
      id: "candidate-map",
      title: "Making the fitment map",
      type: "text",
      body: [
        "The fitment map tells the fitter what to put at each pad base. On the Tomahawk XL, I ruled out stacks that left the pad short of the head, pushed a shim into the head, or needed more than four shims.",
        "C11 is the label for a pad base near the top front of the helmet. The gap there was 23.4 mm. I compared two stacks for that gap, both with a full pad.",
        "I put the pad and shim choices on one map so the team could set up the helmet for a physical fitting. The main map kept more pads in the target compression range. I also included a simpler option with fewer shims to install."
      ],
      inlineIllustrations: [
        { afterParagraph: 2, kind: "light-helmets-shim-comparison" }
      ]
    },
    {
      id: "other-shells",
      title: "Extending the pipeline to other shells",
      type: "text",
      body: [
        "I started with the Medium Tomahawk. It had the fewest moving parts and an integrated liner. I had the original 3D assembly, so I could select the shell, liner, and pads separately and see where each pad mounted. The team checked the first fitment maps on a physical helmet and headform, and I used that work as the reference for the other shells.",
        "The Tomahawk XL came from a handheld scan of an assembled helmet. The scan captured the shell, liner, and facemask together as one mesh. The liner still showed the pad impressions. I painted each pad base to recover the layout and set new landmarks to align the head with the XL shell.",
        "The Apache Lightning Large and XL had a different liner and pad layout. I gave each size its own painted pad bases, labels, and landmarks, then ran the same measurement and fitment steps on those new inputs.",
        "The hardest part was accounting for shell flex. The pipeline measured gaps on a fixed scan. When someone puts on the helmet, the shell can flex and change the space the pads have to fill. That was one reason I treated the maps as a starting point for a physical fitting."
      ]
    },
    {
      id: "real-people",
      title: "Testing the fitment maps in person",
      type: "text",
      body: [
        "The team first tried several of my padding layouts on a physical headform. The main layout fit as drawn. Some alternatives needed shims added around the jaw or removed near the front.",
        "The team in California used a handheld Creality Ferret Pro to scan the other interns' heads and sent me the files. I cleaned up the scans, ran them through the pipeline I'd built, and sent back maps showing which pads and shims to install. In one trial, the team fitted an XL helmet on someone who usually wore a Large. My map called for only a few shims, and the feedback I got was that the helmet felt loose.",
        "I went back through the scoring to see how the layout had passed. I'd set a maximum for how much the pads should compress, so the pipeline could still recommend a stack that barely pressed against the head. I added a minimum to flag stacks with too little compression for a snug fit."
      ]
    },
    {
      id: "where-it-stands",
      title: "Where it stands",
      type: "text",
      body: [
        "By the end of the internship I had a repeatable workflow for generating pad-and-shim layouts and inspecting the measurements behind each one. The trials were promising, and the workflow was still at the prototype stage. Each map gave the fitter a starting point for checking the helmet on the wearer.",
        "LIGHT asked me to keep refining the pipeline the following semester. We planned to build it into a mobile tool that could take a head scan and suggest a helmet size and fitment map for an equipment manager to check. My Curricular Practical Training (CPT) approval got held up, so I couldn't continue in the fall. My work ended with the summer prototype and fitting trials.",
        "I wish I could have worked in person with the team. It was a great experience. I came in knowing almost nothing about football and got to build something the team could try on real helmets with real wearers."
      ]
    },
    {
      id: "references",
      title: "References",
      type: "text",
      body: [
        "[LIGHT Helmets catalog and 3D scanning process](https://catalogs.asbsports.com/vendors/pdfs/Light_Helmets-2026.pdf#page=19)",
        "[LIGHT Helmets fitment and sizing guide](https://lighthelmets.com/pages/get-fitted)",
        "[Apache Lightning customer review about fit](https://lighthelmets.com/products/apache-lightning#:~:text=Bigger%20than%20youd%20think)",
        "[Virginia Tech Helmet Lab youth football helmet ratings](https://helmet.beam.vt.edu/youth-football-helmet-ratings.html)",
        "[A Volumetric Method for Building Complex Models from Range Images](https://www.cs.jhu.edu/~misha/Fall13b/Papers/Curless96.pdf)",
        "[Marching Cubes: A High Resolution 3D Surface Construction Algorithm](https://graphics.stanford.edu/courses/cs348a-21-winter/Papers/Marching_Cubes.pdf)",
        "[Structure-from-Motion Revisited](https://openaccess.thecvf.com/content_cvpr_2016/papers/Schonberger_Structure-From-Motion_Revisited_CVPR_2016_paper.pdf)",
        "[Pixelwise View Selection for Unstructured Multi-View Stereo](https://www.microsoft.com/en-us/research/publication/pixelwise-view-selection-for-unstructured-multi-view-stereo-2/)"
      ]
    }
  ]
};
