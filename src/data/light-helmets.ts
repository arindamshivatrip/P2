import type { Project } from "@/types/project";

const role = "3D Scanning & Fitment Software Intern";
const dateRange = "May 2026 – Aug 2026";
const tools = ["Python", "NumPy", "Open3D", "trimesh", "Blender", "Procreate", "Kotlin", "ARCore", "OpenCV", "COLMAP", "Ultimaker Cura"];
const mediaPath = "/images/projects/light-helmets";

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
        "During the summer of 2026, from May to August, I interned remotely with LIGHT Helmets. LIGHT makes lightweight, modular football helmets, and each one is fitted to the player's head by moving removable foam pads and thin spacers called shims around inside the liner.",
        "My job was to automate the step between scanning someone's head and fitting their helmet, which is currently done by hand with a lot of trial and error. I started by trying to build a head scanner that ran on an Android phone, so getting a head scan would be as simple as walking around someone with a phone, and then moved on to the fitting itself. I was the only developer on it, so I built the whole pipeline, from the raw scans through to a fitment map that says which pad and how many shims go at each spot inside the helmet."
      ]
    },
    {
      id: "background",
      title: "Background",
      type: "text",
      body: [
        "I was really excited when I came across the 3D scanning role at LIGHT Helmets, because it read like it had been written for someone coming from XR. It asked for Unity and Blender, among other things, and the team scanned heads with Scaniverse, Niantic Spatial's scanning app, which I already had experience with from the Niantic Spatial project I'd done with the XR Club. That ended up being a big part of why they thought I'd be a good fit, along with my background in XR and spatial computing. I went through two rounds of interviews, and by the end I really vibed with the team and their mission, which says a lot considering I had absolutely no background in football.",
        "Right now, fitting a LIGHT helmet starts with measuring the circumference of the player's head, either in person or remotely. For school teams and individual players, that number goes into LIGHT's website to pick a shell size, and then the player gets a set of shims and attaches them themselves until the fit feels right. Bigger, more professional teams have people doing fitment in the locker room, swapping pads and shims by trial and error until it works. LIGHT wanted to automate that, so a player could send in a scan of their head and get back a helmet that fits perfectly. Honestly, if you read through LIGHT's reviews, a lot of the negative ones come down to fit.",
        "Working on a project that dealt with physical helmets and physical heads while I was remote was a bit of a challenge. The team, the helmets and the headforms were in Carlsbad and I was in College Park, so I used things like 3D printing to make it work, including printing my own copy of the reference headform."
      ]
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
        "One early position looked fine until I saw that the head was intersecting the rigid liner.",
        "The first solver moved one variable at a time and stalled on its first iteration. I switched to a four-axis grid search that tested tilt and position together. The useful trick was that I could keep the head model fixed and move the measurement points into the head's coordinate frame. That gave me the same measurements and let me reuse the head geometry for every position I tested. In one comparison, the search tested 52,052 positions and reduced the number of points inside the rigid liner from 141 to zero.",
        "### Searching quickly and checking closely",
        "For the later Tomahawk XL headform study, I needed a wider range of positions and rotations around the headform's ear midpoint. I defined that range in a config file and used a seeded Sobol sequence (a way of spreading samples evenly across a space) to place 1,536 candidates across it. A cheaper collision check in Open3D screened the whole set before I spent time on the expensive measurements.",
        "I grouped the promising poses by where they landed and refined five separate groups at smaller and smaller steps, which stopped the search from polishing five near-identical copies of the same seat. For the finalists, I measured clearance across every vertex, tried 12 small nudges in position and angle, and used Blender to check for exact intersections between mesh triangles. The run saved the sampled poses and refinement history as CSVs alongside the chosen transforms.",
        "### Testing against a pose the search had never seen",
        "I kept one manually placed headform completely out of the search, so it played no part in generating, ranking or refining candidates. The automatic run wrote and hashed its result JSON first, and a separate comparison script checked that the frozen result existed before it would load the manual pose. I used the manual placement's exact transform so the comparison kept its original position.",
        "I looked at the ears, the eyes and the left-right balance separately. For the ears, I tested whether a ray from each ear canal made it out through the opening, and I compared gaps at paired stations to catch the head leaning to one side. For the eyes, I swapped a single gaze ray for a cone around each gaze direction, and the manual pose that had looked perfectly reasonable under the earlier checks scored 0% unobstructed samples in the straight-ahead cone, which changed how I ranked it.",
        "The holdout also showed me where the search was thin. Its exact transform sat in a narrow region further forward than anything feasible the broad search had found, while the automatic poses with the most rigid clearance could leave the head floating away from the liner. Both went into the next round, where I sampled the forward region more densely and started judging poses against the pads that could actually fill their gaps.",
        "I reviewed every pose in Blender with the same helmet-local cameras and kept the renders next to the numbers. The manual pose stayed in the record even after the visibility test and the search criteria changed."
      ],
      inlineMedia: [
        {
          afterParagraph: 10,
          media: {
            kind: "image",
            src: `${mediaPath}/seating-manual-front.webp`,
            alt: "Front view of the manually chosen reference-headform pose in the Tomahawk XL shell",
            width: 1000,
            height: 850
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/seating-automatic-front.webp`,
            alt: "Front view of the automatically computed reference-headform pose in the same Tomahawk XL shell",
            width: 1000,
            height: 850
          },
          caption: "Tomahawk XL headform review. Manual pose first, automatic pose second."
        }
      ]
    },
    {
      id: "measuring",
      title: "Building and verifying the ray registry",
      type: "text",
      body: [
        "I built the ray registry before any head was involved. Each sample stores a station ID, the face it came from, a starting point on the helmet and an inward direction. On the Apache Lightning XL, each ray starts just off the center of its face and points along the face normal. The registry belongs to the shell, so the same rays get reused for every head pose I test against it.",
        "Once a head is seated, the distance along a ray to the first bit of head it hits becomes the gap. I went with rays over a nearest-point query because the nearest point can slide sideways onto a different part of the head and end up answering a different question. I saved every individual hit and summarized the station gaps separately, so when an outlier showed up I could look at it without losing the reading behind it.",
        "### Checking the measuring instrument",
        "The Apache Lightning XL ended up with 500 rays across 20 stations. Within each pad's footprint I sorted the faces spatially and spaced its 25 samples by surface area, so a finely triangulated paint edge couldn't hog the sample. The ray origins, directions, face IDs and station indices all lived in NumPy arrays, with the station order stored right next to them.",
        "On the first run, the registry refused to write at all, because one jaw ray was pointing out of the helmet. I traced it to reversed winding and narrowed it down to 21 suspect faces across three stations. A two-pass filter estimated the local normal again after dropping the worst outliers, and I kept the rest of each station and ran the original inward-direction check on the rebuilt set.",
        "Rays all pointing inward still doesn't mean they cover the pad, since they could all be bunched in one corner. So a separate Python verifier rebuilt the origins and directions from the saved mesh and arrays and checked coverage across each footprint. I also rendered the rays in a Blender cutaway to see where they were headed. The rods in that render show the directions stored in the registry, and the actual gap is the first-hit distance once a head is seated.",
        "Before reading any difference between the left and right gaps as asymmetry, I checked the painted footprints themselves. On Apache Lightning, the mirror error of the paint dropped from about 4.5 mm on the Large to 2.1 mm on the XL, and I used that as the bar a left-right difference had to clear before I took it seriously."
      ],
      inlineMedia: [
        {
          afterParagraph: 6,
          media: {
            kind: "image",
            src: `${mediaPath}/ray-field-front.webp`,
            alt: "Front cutaway of the Apache Lightning XL showing inward rays from the liner's pad stations",
            width: 1500,
            height: 1500
          },
          caption: "Front view of the Apache Lightning XL ray registry."
        }
      ]
    },
    {
      id: "reference-headform",
      title: "The headform and helmet shell",
      type: "light-helmets-model",
      body: [
        "I used a reference headform as a controlled input, since its fixed shape gave me a stable surface for watching how changes in pose moved the measurement points. To make a physical copy, I split it into two pieces and prepared them for printing in Ultimaker Cura.",
        "The Apache Lightning Large shell is the geometry I prepared for labeling the stations."
      ]
    },
    {
      id: "candidate-map",
      title: "From gaps to a candidate map",
      type: "text",
      body: [
        "### Putting the padding into the search",
        "An earlier XL fitting trial came back loose. The compression rule capped how much the foam could squash, but it still let through stacks with too little foam to make reliable contact. Some early Tomahawk XL calculations had the opposite problem and asked for five or more shims at a station, past the confirmed limit of four.",
        "So I put the available hardware into the objective. For every station, the evaluator tried half and full pads with zero to four shims. It threw out a stack if the rigid shims would hit the head or if the uncompressed pad wouldn't reach it, and compared the modeled compression of whatever was left against the material reference measurements. A pose only moved forward if every evaluated station had at least one stack within the hardware limit.",
        "I also needed to know the gaps were comparable from one run to the next. On the Tomahawk XL, I rebuilt the origins and directions of all 375 approved rays from their saved footprint faces, checked each one against the accepted set, and replayed the station medians for a known pose, which came back within 0.005 mm. That validation is saved as CSV and JSON, so any later run can check the measurement setup again.",
        "I rescored the earlier candidates and then added 2,048 seeded poses, some around the most informative ones and some in the forward region the search had underexplored. Of those, 248 passed the combined rigid, anatomical and pad-support checks. I refined six groups, reran the full checks and saved one pose before loading the manual holdout back in. Across the 12 small perturbations, every evaluated station had to keep a stack that stayed valid at the base gap and at both extremes of the observed gap.",
        "### Following station C11",
        "C11 is a station at the front of the crown on the Tomahawk XL. In the selected automatic pose with the NOCSAE Medium reference headform (a standard headform used in helmet testing), its recorded gap was 23.4 mm. I checked that gap against the saved station rays and carried the station name all the way through to the output form.",
        "The primary test map calls for a full 16 mm pad and four 4 mm shims at C11, a nominal stack of 32 mm. In a 23.4 mm gap that works out to 8.6 mm of modeled foam compression, inside the reference range for this run. Four shims was also the hardware limit, so that one row tells a reviewer the stack works and that there's no room left to add anything.",
        "### Generating alternative maps",
        "Once the pose was fixed, I used a beam search to combine station choices into complete maps. It builds a map one station at a time and only keeps the most promising partial maps at each step, and I had it hold on to partial maps with different tradeoffs between reference compression, shim count, robustness and left-right balance. The run produced 189 distinct maps, and I carried four into the report: a primary map, one focused on compression, a simpler hardware arrangement, and one with symmetric left and right stacks.",
        "In the primary map, all 15 evaluated circular stations stayed supported across the modeled perturbations, 13 reached the reference compression range, and it used 42 shims in total. The simpler map got by with 18 shims, with 13 stations staying supported and none reaching that compression range. I reported both because that's a tradeoff, and in my opinion it's the reviewer's call to make before deciding what to test, so the pipeline shouldn't make it for them.",
        "The pipeline saves the station feasibility and the alternative maps as CSV and JSON, and renders the four selected maps as PNGs and PDFs on the fitment form. A reviewer can start from the printed map and work back to the pad choice, the gap, the rays and the pose behind any row. The jaw configuration was still uncalibrated, and the map was marked for physical headform validation."
      ]
    },
    {
      id: "other-shells",
      title: "Bringing it to the other shells",
      type: "text",
      body: [
        "I built the first full version on the Medium Tomahawk. It was the simplest of all the shells, with the fewest moving parts, so it was the right one to get everything working on first. The team checked that version against a physical helmet and headform, and it became the reference for everything after it.",
        "From there I moved to the Tomahawk XL, and then to the Apache Lightning Large and XL. The XL scan came in as one fused file with no separate parts, so I rebuilt the input around a frame I set myself. Apache Lightning had its own liner and pad layout, so it needed a new paint target and new labels. Because every run kept its own geometry and settings, I could reuse the method without carrying over the wrong pad layout.",
        "Honestly, accounting for the give of the shells ended up being the hardest part of the entire process, and it's the thing I had the toughest time with."
      ]
    },
    {
      id: "android",
      title: "Acquisition prototypes",
      type: "text",
      body: [
        "### Android scanner",
        "I built the app in Kotlin on top of ARCore Depth. OpenCV picked up reference markers and used pose-from-points to give each scan a head-centred origin and a real scale. The coverage display split the view around the head into zones and nudged the person scanning back toward the areas that still needed another pass.",
        "The app fused the depth frames into a 128 × 128 × 128 voxel volume as a truncated signed distance field, which stores how far each little cube of space is from the nearest surface. Native C++ then ran Marching Cubes to pull a mesh out of it at 5 mm voxel resolution, and the app exported an OBJ, so a phone scan could go through the same geometry review as any imported one.",
        "### Photogrammetry",
        "I also tried offline reconstruction with COLMAP, where one experiment turned 58 frames into a reconstruction in about 35 minutes. The two answered different questions for me: ARCore was about capture and coverage while you're standing next to the person, and COLMAP was about what you could recover later from frames you'd already recorded."
      ]
    },
    {
      id: "real-people",
      title: "Testing on real people",
      type: "text",
      body: [
        "Beyond the headforms, the pipeline also ran on real people. The other interns, who were in California, had their heads scanned with a Creality Ferret Pro handheld scanner, and I took those scans and ran them through the whole pipeline, from cleanup and framing to seating, gap measurement and fitment maps.",
        "The team in California then fitted their helmets in person from my fitment maps to verify them. Working from the other side of the country, this was where my maps met the physical side of the work, with pads and shims going into helmets on people's heads."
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
