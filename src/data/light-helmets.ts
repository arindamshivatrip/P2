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
  title: "Helmet Scan-to-Fitment Pipeline",
  subtitle: "I built a system at LIGHT Helmets that turns 3D scans into a padding layout an engineer can trace back to the original measurements.",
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
  coverImage: `${mediaPath}/ray-field.webp`,
  heroCaption: "Apache Lightning XL cutaway with inward measurement rays grouped by pad station.",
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
        "Right now, fitting a LIGHT helmet starts with measuring the circumference of the player's head, either in person or remotely. For school teams and individual players, that number goes into LIGHT's website to pick a shell size, and then the player gets a set of shims and attaches them themselves until the fit feels right. Bigger, more professional teams have people doing fitment in the locker room, swapping pads and shims by trial and error until it works. LIGHT wanted to automate that, so a player could send in a scan of their head and get back a helmet that fits perfectly. Honestly, if you read through LIGHT's reviews, a lot of the negative ones come down to fit.",
        "Working on a project that dealt with physical helmets and physical heads while I was remote was a bit of a challenge. The team, the helmets and the headforms were in Carlsbad and I was in College Park, so I used things like 3D printing to make it work, including printing my own copy of the reference headform."
      ]
    },
    {
      id: "android",
      title: "Trying different ways to scan a head",
      type: "text",
      body: [
        "The team was already using Scaniverse on an iPad to scan heads. I'd used Scaniverse before with the XR Club, so it was a familiar starting point. The first thing I tried was building my own scanner for Android. I wanted to see if you could get a usable 3D scan just by walking around someone with a phone.",
        "### Building the Android scanner",
        "I built the app in Kotlin using ARCore Depth. OpenCV used a known-size marker to locate the head and anchor the scan in physical space. ARCore tracked the phone as I moved, so the app could line up depth frames and show which directions still needed another pass, including above the crown.",
        "Each frame only saw the head from one angle. I combined the depth readings in a 128 × 128 × 128 grid with samples 5 mm apart. Each grid point kept a short-range estimate of how far it was in front of or behind the surface. As more frames came in, their readings updated that estimate. The surface is where the values cross zero. This representation is called a truncated signed distance field (TSDF). See [Curless and Levoy's original volumetric fusion paper](https://www.cs.jhu.edu/~misha/Fall13b/Papers/Curless96.pdf).",
        "I used Marching Cubes in C++ to find those zero crossings along the edges of each grid cell and connect them into triangles. The app exported the result as an OBJ mesh so I could open it and inspect the geometry. See [Lorensen and Cline's original Marching Cubes paper](https://graphics.stanford.edu/courses/cs348a-21-winter/Papers/Marching_Cubes.pdf).",
        "### Reconstructing a head from video",
        "I also tried recording video and doing the reconstruction afterward with COLMAP. It matches features across frames to estimate where the camera was and triangulate an initial set of 3D points. Its multi-view stereo stage then uses the aligned views to estimate more of the surface. One experiment reconstructed a scan from 58 frames in about 35 minutes. See the original [Structure-from-Motion paper](https://openaccess.thecvf.com/content_cvpr_2016/papers/Schonberger_Structure-From-Motion_Revisited_CVPR_2016_paper.pdf) and [multi-view stereo paper](https://www.microsoft.com/en-us/research/publication/pixelwise-view-selection-for-unstructured-multi-view-stereo-2/)."
      ],
      inlineIllustrations: [{ kind: "light-helmets-scanning", afterParagraph: 5 }]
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
        "The other interns in California had their heads scanned with a handheld Creality Ferret Pro. I ran those scans through the pipeline and sent the team a fitment map for each person.",
        "The team used my maps to install the pads and shims, then checked how the helmets fit the interns in person."
      ]
    },
    {
      id: "where-it-stands",
      title: "Where it stands",
      type: "text",
      body: [
        "By the end of the internship I had a repeatable workflow for generating and reviewing pad-and-shim candidates, with geometry checks and headform comparisons that let me open up any output and inspect the measurements behind it, and maps the team had verified on real people. Each map is still the starting point for an in-person fitting, and the company makes the final call before it becomes a recommendation for an actual wearer.",
        "I wish I could have worked in person with the team. And I wish I'd known when to give up on an approach instead of banging my head against it when it clearly wasn't working."
      ]
    }
  ]
};
