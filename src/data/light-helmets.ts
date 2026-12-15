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
        "I spent May to August 2026 interning remotely with LIGHT Helmets, working on the step between scanning someone's head and deciding what padding goes inside their helmet. The pipeline I built takes a 3D head scan and a scan of the helmet's interior, lines them up in the same space, and produces a candidate pad-and-shim layout (a shim is a thin spacer that raises a pad a few millimetres).",
        "I was the only developer on it, so the mesh cleanup, the pose search, the gap measurements, the fitment maps and the checks that decide whether a map is ready for a reviewer were all mine. It covers two helmet families and five shell sizes, and each of them came with its own geometry and its own pad layout, which made it a lot more interesting than fitting a single helmet would have been."
      ]
    },
    {
      id: "background",
      title: "Background",
      type: "text",
      body: [
        "I applied for the 3D Scanning and Fitment Software Intern role at LIGHT Helmets and went through two rounds of interviews before joining for the summer. What drew me to it was that it sat right where XR and hardware meet. A lot of my XR work comes down to understanding where things are in space, scanning them, anchoring to them and making sure what you see lines up with what is physically there, and this role asked for exactly that kind of thinking. The difference was that the result couldn't stay on a screen or inside a headset. It had to turn into real foam pads and shims sitting inside a real helmet on someone's head, which made every millimetre matter in a way it rarely does in an AR prototype.",
        "Nothing was broken when I got there, and the team already had a reference fit on the Medium Tomahawk that they had checked against a physical helmet and headform. The hard part was doing all of this remotely. The team, the helmets and the headforms were in Carlsbad while I was working from College Park, so I couldn't just pick up a shell, put it on a headform and look. Almost everything I knew about the physical side reached me through scans, renders and messages, and a scan can look completely convincing while hiding a hole, a flipped axis or a facemask fused to the shell. That's a big part of why I leaned so hard on checks I could run from my own desk, so I could tell whether a measurement was right before I trusted it."
      ]
    },
    {
      id: "pipeline",
      title: "The scan-to-fitment pipeline",
      type: "light-helmets-pipeline",
      body: [
        "Most of the work lived in two places: Blender, where I could look at the meshes, and Python scripts, which made every measurement repeatable. NumPy arrays carried the meshes and rays from one stage to the next, JSON held the frames, poses and settings, and CSV is where I reviewed the results station by station. I kept every script right next to the file it produced, so I could always trace a result back to the code that made it.",
        "Each stage hands something concrete to the next one. Intake gives an assessed source scan, cleanup turns it into a working mesh, and framing adds a transform and anatomical landmarks. The Procreate paint readback names the pad faces, seating saves a head pose, and raycasting measures the gap at each station. Finally, the padding search turns those gaps into candidate fitment maps and records which checks each map passed.",
        "### Moving the pipeline between shells",
        "The Medium Tomahawk was my reference point, because the team had already checked it against a physical helmet and headform. The catch was that its seating code expected a tidy GLB with separate parts and landmarks, and the Creality scan of the XL showed up as one fused PLY with no useful hierarchy at all. So I kept what still worked, the basis alignment and the collision search, and rebuilt the input around an anatomical frame saved as JSON, reconciled metres and millimetres between the two, and moved the headform inside a fixed helmet frame.",
        "Apache Lightning had its own liner and pad locations, so I reused the method for preparing and verifying stations and built a new paint target, legend and set of labels for that shell. Because every run kept its own geometry and settings, I could carry the method across sizes without dragging the wrong pad layout along with it."
      ]
    },
    {
      id: "scan-preparation",
      title: "Scan intake and mesh cleanup",
      type: "text",
      body: [
        "I kept the Tomahawk XL handheld scan in its original formats and worked from a PLY copy, because PLY keeps the vertex normals (the direction each point on the surface faces). Before touching the mesh, I checked its size, winding, loose pieces and open edges, and I cut a section through the shell to make sure the scan had captured the liner and the round impressions the pads leave in it. In my opinion that told me far more about the scan than whether the outside looked clean.",
        "The source had 3,849 open boundary edges and a small floating fragment. I deleted the fragment, ran a light six-pass Taubin smooth (a smoothing method that doesn't shrink the mesh the way simple averaging does) so the pad impressions survived, and only filled holes of 60 edges or fewer. That left the crown vents, ear openings and face opening open, which I needed later to check how the head sat inside the shell.",
        "The scan had fused the facemask to the shell, and deleting that thin connected piece risked taking nearby geometry with it, so I made two working meshes, one with the mask and one without, and compared them. I ended up using the with-mask PLY for painting and gap measurement, since the mask sits outside the cavity and still matters when you check what the wearer can see.",
        "The bigger headache was a dropout on the side of the jaw. I tried several ways to fill or resurface it, but the mesh there was folded over itself and had no clean edge to rebuild from. In the end I left the damage in the source and excluded those faces from the gap samples, so the station still shows up in the locator while its measurements only come from surface I could trust."
      ]
    },
    {
      id: "reference-frame",
      title: "Coordinate frames and anatomical landmarks",
      type: "light-helmets-landmarks",
      body: [
        "The head and the helmet arrive as two separate scans, and wearer left has to mean the same thing on the mesh, on the station labels and on the finished form. A flipped axis is sneaky, because everything can look completely plausible on screen while a measurement quietly lands on the wrong side of the helmet.",
        "For the Apache Lightning Large, I put the origin at the midpoint between the ears and used a right-handed frame in millimetres, with positive X as wearer left, Y as up and Z as forward. I checked the left-right direction against mirror symmetry, the traced ear axis and the chord across the eye bar, and the two landmark directions agreed with it to within a degree.",
        "For the Tomahawk XL, I started with the painted crown and the front-to-back station centroids as landmarks. I saved the frame as JSON and built a Blender locator with named surface patches, inward normals and axis markers, which let me check the same orientation from inside the liner, from the front and from both sides.",
        "A later alignment based on markers fell apart in profile. The front marker sat high on the shell, so treating it as the full forward direction bent the up axis when the frame was built (a Gram–Schmidt step, which makes each new axis perpendicular to the ones before it). I rebuilt the frame around the ear axis and the up direction, took the third axis from their cross product, and only used the front marker to confirm which way it pointed. Then I threw out the gap readings from the old alignment and saved the corrected starting pose before running the seating tests again."
      ]
    },
    {
      id: "station-definition",
      title: "Blender to Procreate and back",
      type: "text",
      body: [
        "A raw liner scan gives you dents and curves, and the pipeline needed named pad stations it could find again every time. So I unwrapped the cleaned mesh in Blender and exported a USDZ I could paint on in Procreate, along with the OBJ, MTL and a blank texture. For Apache Lightning I also made a target that showed only the interior, so the outside of the shell didn't get in the way of reaching the liner.",
        "### Making paint readable as geometry",
        "The shell has an inner and an outer wall, and if a projection puts both on the same pixels of the texture, you can't tell which wall a stroke of paint belongs to. I packed them into separate UV islands, checked for overlap by rasterizing the atlas, and saved the face IDs and UV coordinates in NumPy arrays, so I could read the painted texture straight back without relying on the vertex order surviving the export.",
        "Every named station got its own color. On the Apache Lightning Large, I made sure stations that sat close together or mirrored each other got colors that looked very different, so they were harder to mix up when reading the paint back. On the Tomahawk XL, I sampled the paint on each mesh face and kept only the largest connected patch of each color to get rid of stray strokes. That pass recovered all 19 painted pad bases and saved their faces, centroids and areas as JSON, with colored PLYs to review them.",
        "Later edits shifted some of the face numbers on the master mesh, which made the exported face lists stale even though the shell looked identical. From then on I treated the material assigned to each face in the Blender master as the source of truth for which station it belonged to, and read it again after every edit. I also kept the full outline of each pad separate from a smaller area that I sampled, because near a pad edge or a rib the boundary wasn't reliable enough to measure."
      ],
      inlineMedia: [
        {
          afterParagraph: 4,
          media: {
            kind: "image",
            src: `${mediaPath}/paint-key.webp`,
            alt: "Apache Lightning Large Procreate paint key assigning a distinct color to each of the 20 named liner stations",
            width: 1120,
            height: 1450
          },
          caption: "Apache Lightning Large paint key."
        }
      ]
    },
    {
      id: "seating",
      title: "Seating the head",
      type: "text",
      body: [
        "Where the head sits decides every measurement that comes after it. In one early comparison, I read the head overlapping the scanned liner as space the foam would take up when it compressed. Then I checked what the mesh actually represented and found there was no foam in it at all, so those overlaps were rigid surfaces running into each other, and a seat that had looked fine had to go back through the checks.",
        "The first solver moved one variable at a time and stalled on its very first iteration. I swapped it for a grid search over four axes, testing tilt and position together while the helmet stayed put. The useful trick was that moving the head and moving the points you query against it are the same thing, so I could transform the query points into the head's frame and reuse its geometry for every candidate. In one computational comparison, the search went through 52,052 poses and brought the number of sampled points pushing into rigid geometry from 141 down to zero.",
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
      ],
      inlineMedia: [
        {
          afterParagraph: 8,
          media: {
            kind: "image",
            src: `${mediaPath}/fitment-map-c11.webp`,
            alt: "Detail of the primary Tomahawk XL test map with C11 circled. Its x4 label means four shims, and the absence of HT means a full pad.",
            width: 870,
            height: 307
          },
          caption: "C11 on the primary test map."
        },
        {
          afterParagraph: 12,
          media: {
            kind: "image",
            src: `${mediaPath}/candidate-map.webp`,
            alt: "Tomahawk XL fitment map showing the computed pad thickness and shim count inside each numbered station",
            width: 1237,
            height: 1600
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/candidate-map-simple.webp`,
            alt: "Tomahawk XL hardware-simple alternative map with fewer shims for the same reference headform and pose",
            width: 1237,
            height: 1600
          },
          caption: "Primary and hardware-simple Tomahawk XL maps for the same headform pose."
        }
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
