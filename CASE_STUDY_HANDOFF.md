# Case study rewrite: handoff

_For any chat picking up the portfolio case-study rewrites on arindamtripathi.com. Written Dec 5, 2026, after Daybook and Trove were rebuilt. Updated Dec 11 after Piano Pal; the next page is Reframed (see "Next up: Reframed" at the end)._

## What this task is

Rewrite each project page on arindamtripathi.com so it tells the story of how the work was made, in Ari's own voice, with real media and only things that are true and built. Two Ways of Seeing, Daybook, Trove and Piano Pal are done and are the reference pages. Everything else still needs the same treatment.

Read these first, in this order:

1. `CASE_STUDY_GUIDE.md` in the repo: the full rules. The "Rules from the Daybook rewrite" and "Rules from the Piano Pal rewrite" sections hold most of what Ari corrected.
2. `src/data/daybook.ts` and `src/data/trove.ts`: the finished pages to copy structure and tone from.
3. `src/data/two-ways-of-seeing.ts`: the first reference page, which Ari rewrote himself (best voice sample).
4. `DESIGN_GUARDRAILS.md`: visual rules (no pills, no decorative numbering, motion only with a job).

## Where things live

- Portfolio repo: `C:\Users\Ari\code\P2` (Next.js 15, Tailwind). GitHub `arindamshivatrip/P2`, branch `master`. Vercel deploys on push. **Ari pushes, not you.**
- Page data: `src/data/<project>.ts` for pages already on the section format, `src/data/projects.ts` for the older ones.
- Project source folders (likely, confirm with Ari): `C:\Users\Ari\Documents\Projects\` holds `agent-to-3dui-video`, `android-hack-2026`, `AuraMarkerTest`, `ImmerseTheBay2026`, `SVSD`, `Framing_Tests`, `Same500Meters`, `Same500Meters-xr`, `The Ambient Display` (Daybook and Trove), `Information Repository`. Each project's own docs, decision logs and git history are the source of truth for facts.

## The page format to use

Move older pages from `projects.ts` onto the section format (`detailSections`), like Daybook. That routes them through `ProjectDetailShell`, which has all the newer pieces.

Available building blocks (see `src/types/project.ts` and `src/components/projects/`):

| Need | Use |
|---|---|
| Plain section | `type: "text"`, body lines; `### Heading` for sub-headings; `**Label.** text` for a bold lead-in |
| Image or clip inside a section | `inlineMedia` with `afterParagraph` (1-based, counts every body line including `###` lines) |
| Looping clip | media `kind: "video"`, MP4 + poster + width/height. Renders with `MotionClip` at its own aspect ratio, visible Play/Pause controls, tall clips centred |
| Two side by side | `secondaryMedia` (works with images or videos) |
| Three or more phone screens | `gallery` |
| Research or decisions as "this, then that" | `type: "research-map"` with `researchMap` themes (feature label, `finding`, `feature`). Renders as two columns: "The research" / "In <product>" |
| System diagram | Build a small static SVG component like `architecture-diagram.tsx` or `trove-pipeline.tsx`, add a section type for it, render it in the shared branch of `ProjectDetailSectionBlock` |
| Hero clip instead of a still | `video: { src, poster, title, natural: true }` on the project |
| References | A final `text` section titled "References" |

Captions render with `MediaCaption` sitewide (small, muted, italic).

## How Daybook was structured (copy this shape, adapt the sections)

1. Line under the title: plain description ("An AI-enabled calendar and task management system.")
2. **Overview**: what it is, what it combines, where it runs. No story.
3. **Background**: the real origin, in Ari's voice.
4. **The core idea** in Ari's phrasing ("A fundamental rethinking of the calendar"), ending in the first version with its media.
5. **Research or decisions**, two-column, implementation side about the product (not "I").
6. **The views**: each view with its design reasoning and a clip, plus "Across devices".
7. **Technical depth** where it's the point (Daybook: "A local LLM on a small machine"; Trove: "How the AI works" with a pipeline diagram).
8. **Architecture** with a diagram, if it's a system.
9. **References**.

No Reflection, no "How I used AI", no question headings. End with a short closing in Ari's own words (ask him for it), so the page doesn't stop abruptly.

## How to work with Ari

- **Sweep the docs before writing.** Use cheap read-only sub-agents (Explore, small model) to pull decisions, dates, Ari's recorded wants and available media from the project folder. Every fact traces to a source. Mark guesses and ask.
- **Ask Ari for the story parts docs can't give**: why he started, what annoyed him, why he changed direction, a moment it paid off. Rough voice notes are fine. Build from his sentences and keep them close to how he said them.
- **He edits by dictation, section by section.** Messages mix several requests. Apply **every** point, including ones mentioned in passing, and confirm each back. Missing one is the fastest way to lose his trust.
- **Show options visually** when he asks for design alternatives (a quick inline mockup with 2–3 directions), then build the one he picks.
- **One page at a time**, checked with him before the next.

## Writing rules that came up most

- Don't over-explain. If a line restates what the media shows, cut it.
- No em dashes, no "not X, but Y", no trailer lines, no flowery abstractions, no staccato fragments.
- Captions short: "The first iteration." Never "recorded from the original code with sample data."
- Inspiration credits in one plain clause, never a breakdown.
- Only built features, present tense. No "will", no "(planned)".
- Name a device once, then refer to it plainly. No signposting ("this page", "above").

## Media rules

- Prefer real motion: short silent loops, **MP4 only** (H.264, yuv420p, `+faststart`). WebM caused a pink band at the top of clips in Chrome on Windows.
- Real footage beats renders. Real screen recordings beat replays, and say which app is shown.
- **No real personal data.** Replace names, schedule items and reminders with harmless text in the same font and colours (PIL plus a matching font). Ari hates blur.
- No third-party artwork (album covers, others' art) in renders. Real footage of Ari's own device in use is fine.
- E-ink (Kindle) content is grayscale only.
- Confidential client work (L'Oréal, SP Digital): typographic card or Ari-owned visuals only, never client logos or data.

## Getting captures from Codex

Ari runs Codex on his Windows machine with Playwright. Give it a precise prompt: which build or commit, a synthetic fixture or seed, a fixed clock, 1440×900 desktop or a 390–410 px phone viewport, MP4 only with PNG posters, slow visible interactions, no real data, no browser chrome, output folder, and "report the commit and seed used". Then check its output yourself: Codex once rendered real album art after being told not to.

## Building and verifying

- Ari's PowerShell blocks `npm`: use `npm.cmd run dev` / `npm.cmd run build`.
- In a Linux sandbox, `node_modules` are Windows-installed, so only `node node_modules/typescript/bin/tsc --noEmit` and ESLint (`ESLINT_USE_FLAT_CONFIG=false node node_modules/eslint/bin/eslint.js --ext .ts,.tsx <paths>`) work. Run both before handing over.
- The production build runs `react/no-unescaped-entities`: escape apostrophes in JSX text (`{"..."}` or `&apos;`).
- Ari's dev server on `localhost:3000` can be opened in the desktop app's built-in browser to check desktop and 390 px.
- Hand Ari the commands: `npm.cmd run build`, then `git add <only the files you changed>` (other sessions and Codex work in the same repo, so never `-A`), `git commit -m "..."`, `git push origin master`. Build first, and don't push if it fails.

## Page queue

Done: **Two Ways of Seeing**, **Daybook**, **Trove**, **Piano Pal** (Dec 11).

### Work, featured first

| Page | Format now | Known issues |
|---|---|---|
| **Reframed** (`projects.ts`) | Old | Homepage #1, Ari's HCIM thesis. Connect the exhibition image to an implementation decision (D5). Media weight fixed in the Dec 11 audit (15.3 → 5.5 MB) |
| **Aura Desk** (`projects.ts`) | Old | Off the homepage since Dec 11. Overview repeats the first "What I did" bullet word for word |
| **Light Helmets** (`projects.ts`) | Old | Off the homepage since Dec 11 |
| **Agent-to-3DUI** (`agent-to-3dui.ts`) | Sections | 4 question headings, Reflection. Hero should lead with a real frame, not the project name (D4). Mobile cover-control overlap fixed in the Dec 11 audit |
| L'Oréal ML Planning Suite | Old, confidential | Replace "worked on / helped / contributed" with what Ari owned. Define "+24% efficiency" or remove it |
| Smartphone Use and Mental Wellbeing | Old | |
| Shoot-It AR Laser Tag | Old | |
| Music Lyrics Transcription | Old | |
| TrailTogether | Old | |
| Revamping ShopeePay | Old | |
| VR Heatstroke Education Simulator | Old | |
| Niantic Spatial AR | Old | |
| L'Oréal Analytics Storefront | Old, confidential | Same ownership wording issue |
| SP Digital Utility Platform | Old, confidential | |
| Media Framing Sentiment Pipeline | Old | |

### Experiments

| Page | Format now | Known issues |
|---|---|---|
| **SnaPT** (`projects.ts`) | Sections | Featured #1. Ari rewrote it himself, so it's a voice sample: only a light pass on Reflection. Keep the existing hero and inline posters |
| **Social Sprints** (`social-sprints.ts`) | Sections | SVSD competition entry. 6 question headings, Reflection |
| AI-assisted Portfolio Platform | Old | Featured |
| TrailTales | Old | Featured |
| Pico Game Jam VR Flight | Old | |
| IntroNUS | Old | |

Suggested order: Reframed, Aura Desk, Agent-to-3DUI, Light Helmets, Social Sprints, then the rest of Work, then Experiments. For the low-priority pages, a lighter version of the structure (Overview, Background, the work, media) is enough.

## After each page

Update Ask Ari's knowledge, starter questions, `llms.txt` and MCP content if the page's facts changed (see `src/lib/arillm/`). Add any new rule Ari sets to `CASE_STUDY_GUIDE.md`.

## Piano Pal notes (Dec 11)

Specific to this page, not general rules:

- Sheet music folded into Free Play as one short paragraph (Nehemiah's pipeline, 37 songs). The Judging section was removed; Ari didn't want the demo-setup hiccup on the page.
- Clips come from `ImmerseTheBay2026/demo-video/public/footage/brag/` (1080p), encoded to 1280×720 H.264, CRF 26, no audio, with posters. The `audio-only` and `voice` clips show a teammate's face, so they weren't used.
- Background names ManageXR's prize track as the glasses track. Mentra Live is named next to XREAL Aura as an example of smart glasses.
- `still-*-v2.jpg` and the original `still-*.jpg` files are no longer used by the page.

## What happened on Dec 11

- **Piano Pal rewritten and live** (commit `c5477ce`). Sections: Overview, Background, Modes (Guided Lesson / Free Play / Screenless mode), Building it in 36 hours, At the demo. Six looping clips replaced the blurry stills. Ari dictated Overview, Background, Modes, the build section and the closing himself.
- **Site audit fixed and deployed** by a separate session (`85ed17a`, report in `audit/portfolio-2026-12-11/REPORT.md`). 12 of 13 findings fixed: the Work list renders without JS, offscreen clips load on scroll, Reframed mobile weight went from 15.3 MB to 5.5 MB, API validation, contrast, skip link, privacy page, framing headers. Ari kept the visitor counter's +300 offset on purpose.
- **Homepage now features** Reframed, Agent-to-3DUI, Piano Pal, Daybook, Trove, in that order (Codex, `bc29e53`). Aura Desk and LIGHT Helmets came off the homepage. The credentials line was removed (`7cf67d6`).
- **Ask Ari knowledge and suggested questions refreshed** (`07d1c3b`).
- `CASE_STUDY_GUIDE.md` gained "Rules from the Piano Pal rewrite" (general rules only). Notes that only apply to Piano Pal are in the section above.

## Next up: Reframed

Page data: the `reframed-passthrough-ar` entry in `src/data/projects.ts` (around line 297), still in the old format (summary, 4 "experience" clips with long descriptions, 5 "In the room" photos, highlight bullets, metrics). Move it to its own `src/data/reframed.ts` on the section format, the way Piano Pal is built. Keep `homeOrder: 1`.

**Project folder:** `C:\Users\Ari\Documents\Projects\Framing_Tests` (Unity project, read-only is enough). Start with `READMEDOCS/README.md`, the index of these docs:
- `project_framing_tests.md`: the whole pipeline (passthrough camera, background-threaded Android ORB plugin, corner-plane wall-anchored video overlay)
- `ARCHITECTURE.md`
- `artworks.md` and `artwork_riddles.md`: the 5 targets (Great Wave, Wheat Field with Cypresses, Oedipus and the Sphinx, a terracotta plaque, Mezzetin) and the riddle object for each (Fuji, cypress, staff, horse, guitar)
- `project_scissors_video_slice.md`: cutting a freehand piece out of the animated painting with a scissors beam
- `project_magic_wand.md`: the wand that checks whether the cut piece contains the riddle object
- `project_extracted_objects.md`: a correct cut becomes a small 3D model of the object
- `project_museum_plaques.md`, `project_floor_trashcan.md`, `project_detection_tuning.md`, `project_open_issues*.md`
- `user_role.md` mentions "course 731". Ask Ari whether Reframed started as a class project.

The docs were written in July 2026. Check what was actually shown at NextNOW Fest (Sept 10–11, 2026) before describing any feature as built.

**Facts already known (from memory and the current page):**
- Solo project, built through UMD's New Works Incubator (Immersive Media Design). Quest 3 passthrough AR. Formerly called "Frames That Speak".
- Shown at NextNOW Fest at the Clarice, 50+ visitors over two days. Many were trying passthrough AR for the first time. An older woman waited about 20 minutes in line and said it was absolutely worth it. v1 was also shown at Henson Mania.
- It is the basis of Ari's HCIM thesis: whether AR can get people to pay more attention to art. Advisors: Prof. Ming Lin and Dr. Beth Bonsignore.
- Existing media in `public/images/projects/reframed-passthrough-ar/`: hero loop, 4:3 thumbnail loop, 4 clips (Van Gogh activation, Great Wave activation, cypress coming out of the painting, walk-around parallax), 5 room photos (installation, floor marker, observing, five artworks, lab test).
- Known gap: connect the exhibition photos to a design decision (for example, why each session starts at a floor marker).

**Ask Ari first (voice notes are fine), before drafting the story sections:**
1. Why he started it, back when it was "Frames That Speak", and where the idea came from.
2. Why it became a hunt across five artworks (riddle, scissors, wand, extracted object) instead of only animated paintings.
3. Decisions behind the setup: the floor marker, why these five artworks, the museum plaques.
4. NextNOW moments to keep, besides the woman in line.
5. How he wants the thesis line worded.
6. A short closing in his words.

**Media plan:** loops over stills. Check the folder for raw headset captures at a higher resolution than what's on the site, and for footage of the scissors, wand and extracted-object steps, which aren't shown yet. Don't show visitors' faces without Ari's OK. The artworks are public-domain classics, which is fine. The 5.5 MB mobile budget from the audit should not grow by much.

**Working style:** same as Piano Pal. Draft from the docs, have Ari read it on `localhost:3000` (`cd C:\Users\Ari\code\P2` then `npm.cmd run dev`, opened in the built-in browser), and apply every point he dictates, section by section. Codex works in the same repo and deploys too: commit only your own files.
