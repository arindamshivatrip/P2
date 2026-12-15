# Case Study Writing Guide

_Written Dec 2026 from the rounds of edits on Two Ways of Seeing (`src/data/two-ways-of-seeing.ts`), where Ari rewrote a first draft section by section. That page is the reference example. Use this guide for any case study that needs to sound like Ari wrote it, and to fix the older pages. Daybook is the second reference page; see the rules from its rewrite below._

## The one rule behind all the others

A case study is about **how the work was made and why it went the way it did**. The page shouldn't summarize the work itself, because the video, prototype or demo is already embedded on it. If a sentence restates what the artifact shows, cut it.

## Page structure

1. **Line under the title.** One sentence saying what the project is and what question it asked. It's the reason to keep reading.
   > "A video project where I pulled a year of photos off my phone and my camera to find out whether the camera I reach for changes what I pay attention to."
2. **The artifact, at its real aspect ratio.** Embed the video or demo directly (see `YouTubeEmbed`). Never crop it into a hero frame, and don't add a separate "Watch the video" button when the video is already playable on the page.
3. **Overview.** The context a reader can't get from the artifact: what it was for (course, brief, competition, job), the actual prompt in a sentence, how long it took, and where the question came from. Look the brief up at the source (ELMS, the competition page, the job description) and never paraphrase it from memory.
4. **Plain-label sections for the real work**, in the order it happened: `The data`, `The process`, `Image classification on device`, `Building the scenes`. Use a short noun phrase that says what the section covers.
5. **Stop when the work is described.** Don't add a section just because case studies usually have one.

## Write it the way Ari would say it

- **Start from Ari's own words.** If he dictated a line ("I'm a photographer and also a bit of a data hoarder", "I'm terrible at logging habits"), keep it close to how he said it. Clean up the grammar, not the voice.
- **Plain over clever.** Say what happened. No dramatic framing, no setups for a reveal, no lines that sound like a trailer.
  - Cut: "Each one showed something the calendar couldn't, but none of them told the whole story on its own."
  - Cut: "Some calls were about honesty more than style."
  - Cut: "How did I check my own ending?" (as a heading)
- **No signposting.** Don't write "The video above…", "This page is about…" or "In this section…". The reader can see the page.
- **No stating the obvious.** Leave out things visitors already know or can see: that he's at UMD, the runtime, "every chart is built from my data".
- **Refer to things the way a reader would.** Name a device once ("my Fujifilm X-T30 II"), then say "my camera". Don't repeat brand names every sentence.
- **Medium-length sentences that reason through it**: what happened, why, and what changed next. No stacks of short punchy fragments, no "not X, but Y", no em dashes.

## What to keep and what to cut

**Cut trivia:** counts that don't change anything (52 duplicate photos), housekeeping (recovering why old photos were taken), production stats nobody asked for (rough cut 8:28 vs final), and small asides.

**Keep substance, and expand it:**
- **The process, one paragraph per idea:** what it was, why he picked it, what didn't work once it was built, and how it changed in the final version. "I tried rolls of film" is a skeleton. A real process paragraph says the frames read as texture at that size, so the video changed the scale.
- **Methods, and how they were checked.** If there was an evaluation, give it (100 hand-labelled photos, 79 matched). If there was no ground truth, say how the work was checked by hand and what the limits are (named-people counts are a floor).
- **Decisions that reflect his values**, stated once and factually, like keeping personal photos on his own laptop.

**When trimming, don't overcorrect.** Feedback on one sentence isn't a request to shorten the whole page. Ari expects everything not called out to stay, and expects the substantive parts to get deeper. A first draft that's too long gets cut. A second draft that lost the process gets sent back.

## Sections to remove by default

- **How I used AI.** Leave it out unless Ari asks for it on that page.
- **Reflection.** Drop it unless he has written a real one himself. A generated lesson-learned paragraph reads as filler.
- **Logistics sections** ("crew of one", tools used, timeline breakdowns). If a detail matters, fold it into the section where it belongs.

## Media

- **Show Ari's own process artifacts:** hand sketches, early digital versions, comparison grids, storyboards. On Two Ways of Seeing these replaced stills from the final video, which only duplicated it. Pair a hand sketch with its built version when both exist.
- **Captions say what the reader is looking at**, in one plain sentence.
- **Don't host other artists' work.** Link to it instead (see `relatedLinks`).
- **Don't name private people** (friends, classmates) unless Ari confirms for that page. Faces in small thumbnails are fine; names are not.

## Visual chrome

- **No rotated stamps, status pills or decorative badges** on case studies or experiment cards. Status goes in the existing meta line as plain text. These were removed site-wide in Dec 2026, so don't reintroduce them. See also `DESIGN_GUARDRAILS.md`.
- **Media keeps its own aspect ratio.** Use `object-contain` or match the frame to the media. If the hero frame crops the content, change the frame.

## Workflow for revising a page

1. **Gather sources before writing:** decision logs, checkpoint PDFs, ELMS assignment pages, repos, and Ari's own notes. Every fact on the page should trace back to one of them.
2. **Draft the structure above**, then fill each section from the sources in Ari's voice.
3. **Mark anything that's a guess** (a reason, a duration, the exact brief) and ask Ari before publishing. Never ship a guess as fact.
4. **Run the review checklist below**, then build (`npm run typecheck`, `npm test`, `npm run build`) and view the page at desktop width and around 390 px.
5. **Commit with a plain message. Ari pushes.**

## Review checklist

Search the draft for these, and fix every hit:

- `above`, `this page`, `in this section`: signposting
- `—`: em dashes
- `not just`, `not only`, `, but `: check every one for "not X, but Y" framing
- section titles ending in `?`: rename to a plain label unless it's a question a reader would genuinely ask
- `Reflection`, `How I used AI`: remove unless Ari wrote or asked for them
- any number in the copy: does it change the reader's understanding? If not, cut it
- any sentence the embedded artifact already shows: cut it
- any sentence that sounds like a trailer or a pull quote: rewrite it plainly

## Rules from the Daybook rewrite (Dec 2026)

Daybook (`src/data/daybook.ts`) is now the second reference page. These came out of Ari's rounds of edits on it.

### Structure
- **The line under the title describes the product in plain words** ("An AI-enabled calendar and task management system."). Not a question, not a story.
- **Overview is about the system**: what it is, what it combines, where it runs. The story goes in **Background**, in Ari's voice, starting from the real origin (Daybook started as a Spotify display on a Kindle, not as a planner).
- **Section titles are plain nouns or Ari's own phrasing** ("A fundamental rethinking of the calendar", "Finding inspiration in research", "The views", "Architecture").
- **Group related views in one section** (in-app views and per-device views together) instead of giving each its own section.
- **Systems get an architecture diagram**, not a tiered "where I see it" map. Name only patterns the project really uses.
- **Related links don't go at the top.** Cross-links to other projects aren't important enough to sit above the Overview.
- **No conclusion or Reflection** unless Ari writes one.

### Research and decisions
- **Research to implementation is a two-column list**: the feature name on top, "The research" on one side, "In <product>" on the other, each a complete sentence.
- **The implementation side describes what the product does**, not "I" or "me", and says how where it matters (for example "from the Add sheet, a shortcut or ChatGPT over MCP").
- **No inline citations and no "In Daybook:" colon form.** Citations go in a References section at the end of the page.
- **Only built features.** No "will" and no "(planned)". If it isn't built, leave it out.

### Voice
- **Don't over-explain.** One idea per paragraph, let the media carry what it shows, and cut lines that restate the obvious.
- **Inspiration credits stay short** ("inspired by Teenage Engineering and Dieter Rams, with paper and ink tones..."), never a breakdown of who contributed what.
- **Keep Ari's dictated lines close to how he said them** ("Building is, after all, about taking what you're given and running with it.") and weave quotes into sentences instead of setting them apart.
- **Avoid flowery abstractions** ("Treating them as one problem doesn't mean treating them as one thing") and cadence that reads like a list of clauses.

### Captions
- **Short and plain**: "The first iteration.", "From the first Home to the current one.", "Daybook on a phone." Never over-specify ("recorded from the original code with sample data").

### Media
- **Real motion over stills.** Short silent loops (MP4 only, H.264 yuv420p): WebM caused a pink band at the top of clips in Chrome on Windows. Clips play at their own aspect ratio, tall ones centered, with a visible Play/Pause button. Supply a poster for reduced motion and deferred playback.
- **Real footage beats renders** (a phone video of the Kindle on the desk). Real screen recordings beat replays; label honestly which app is shown.
- **No real personal data.** Replace schedule items, names and reminders with innocuous text in the same font and colours. Don't blur, it looks bad.
- **No third-party artwork in renders** (album covers): use placeholders. Real footage of Ari's own device in use is fine.
- **The Kindle is grayscale**, so nothing about it should show colour.
- **Keep interactive pieces simple.** Scrollytelling timelines, highlighter sweeps and pinned boards were all rejected as clunky. A clean static layout won.

### Workflow
- **Sweep the project's own docs first** (decision logs, product and design docs, READMEs, git history) with cheap read-only agents, and follow what they record instead of guessing.
- **Ask Codex for captures** with a precise prompt: synthetic seed, fixed clock, commit, viewport, MP4 only, posters, no real data, report what was used.
- **Ari edits by dictation, section by section.** Apply every point in a message, including ones mixed in with other requests, and confirm each one back.

## Rules from the Piano Pal rewrite (Dec 2026)

These apply to every page.

- **Loops over stills.** Where footage exists, use short silent loops of the actual thing (the overlay, the score, the menu) in place of screenshots. Cut them from the highest-resolution source in the project folder (Piano Pal's raw clips were 1080p, the old stills were 720p frames stretched to 1600 px, which is why they looked blurry). Never upscale.
- **Every clip shows something the text doesn't already show,** and each interaction gets shown once, in the section where the text talks about it (the hand menu sits with the paragraph about designing it, not under Free Play).
- **No section for a detail.** A topic that only supports one part of the product goes inside that part as a short paragraph, not its own section.
- **Group by how the product is used.** If the product has modes, one section with a sub-heading per mode. Features that run across modes (like a coach) go inside the mode text, not as sibling sub-headings.
- **Don't end abruptly.** Close with a short section in Ari's own words. Ask him for it; don't write a reflection for him.
- **Teammates are named with what each one built.** Ari's own part is said plainly ("I worked on..."), never "I owned the X side:".
- **Check facts against the source, not memory.** Example: the glasses track at Immerse the Bay was ManageXR's sponsor prize, which only showed up on the Devpost prize list.

## Rules from the Reframed rewrite (Dec 2026)

- **Hero and preview loops are real footage only.** No burned-in captions ("Fuji rises from the wave"), title cards or HUD corner frames. Cut a short sequence that shows the core loop of the project (Reframed: a painting is recognized, an object is cut out, it becomes 3D) and keep it near 10 s and about 1 MB. The card cover (`previewVideo`) can be stylized, but each project gets its own style (Agent-to-3DUI dark glow, Trove warm editorial, Two Ways poster, Reframed gallery wall). Show Ari two or three stills before animating one, and never change a project's existing cover without asking. Make covers 16:10 (1152×720) or 16:9. The homepage panel and cards are 16:10, and the /work hover panel takes the media's own shape. Use new file names, so caches don't serve the old loop.
- **One section for showing the work, not one per event.** Put the event stories, the reactions and what the shows taught Ari in one section (Reframed: "Showing it to people"). Name the other events in Background.
- **The closing can be its own short section** ("Where it stands"): current status, what's next, in Ari's words. Don't write "X is still in progress and it's what my thesis grew out of" or a neat summary line.
- **Diagrams stack on narrow screens.** Keep the wide SVG at `md` and up, with a stacked version below it, so phones never scroll sideways. See `reframed-diagrams.tsx`, `architecture-diagram.tsx` and `trove-pipeline.tsx`.
- **Keep Ask Ari in step with the page** (`content/ari.md`): show order, what changed after each show, status. Run `npm.cmd test` before pushing, because the publishing test reads `ari.md`.

## Rules from the LIGHT Helmets rewrite (Dec 2026)

- **Don't overwrite.** Keep each section condensed and straightforward. Cut file formats, library names and side details unless the point depends on them, and explain any term that stays in a few words. Ari repeated this on almost every section.
- **No personified or dramatic phrasing.** Things don't "arrive", an axis isn't "sneaky", a bug isn't a villain. Say what the problem was and what Ari did about it.
- **Let the excitement through.** Background should sound like Ari choosing the work because he wanted it (what drew him in, why they picked him), not like a routine account.
- **Order sections the way the work happened.** Check the project's own logs before deciding (LIGHT Helmets: the pads were painted before the frame was set, because the frame came from the painted pads). Move "how it spread to other versions" to its own section after the main method.
- **Never show a client's internal documents.** No fitment sheets, filled-in maps or paint keys drawn on the client's form, even cropped. For the station map, use Ari's original paint colors and station labels with schematic positions and an independently drawn liner.
- **Diagrams use the house style.** Outlined boxes on the framed panel, small muted labels, dashed lanes, and the accent only on the one box that matters, as in `trove-pipeline.tsx`, `reframed-diagrams.tsx` and `light-helmets-pipeline.tsx`. Filled tan cards with orange edges read as rough. When Ari asks for alternatives, build them on a temporary preview route in the real site, then delete it after he picks.
- **Render from the real source files when you can.** The cloud workspace can install Blender as a Python module (`pip install bpy`) and open the `.blend`/`.glb` files under `docs/projects/<project>/source-material/`. Render with a fixed camera and transparent background, export markers as 2D positions, and put labels on as SVG or HTML so they stay sharp (`light-helmets-landmarks.tsx`).
- **Responsive means checked, not assumed.** Verify every diagram at 390, 768, 1024, 1100 and 1440 px with no sideways scroll. At 1024 to 1099 px the sidebar squeezes the column, so wide diagrams switch to their stacked version there too (`lg:max-[1099px]`).
- **Describe methods accurately.** A search that scores poses is a search, not machine learning. Mark any line that is a guess and ask Ari.
- **Check which dev server you are looking at.** Codex runs its own worktrees on other ports (`127.0.0.1:3100` was Codex's `light-helmets` worktree), so confirm the page shows the `P2` folder's edits before judging them.

## Pages to revisit with this guide

LIGHT Helmets is mid-rewrite (Ari's section-by-section pass, Dec 15). Agent-to-3DUI is next for a copy pass after it. The L'Oréal pages have known ownership wording issues, and the Aura Desk rewrite is deferred. Reframed and Social Sprints were completed on Dec 14. Use `CASE_STUDY_HANDOFF.md` for the current queue and check each case study with Ari before moving to the next.
