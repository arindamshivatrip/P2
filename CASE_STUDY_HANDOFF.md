# Case study rewrite: handoff

_For any chat picking up the portfolio case-study rewrites on arindamtripathi.com. Written Dec 5, 2026, after Daybook and Trove were rebuilt. Updated Dec 14 after Reframed and Social Sprints. Agent-to-3DUI is next for a copy pass. Aura Desk is deferred._

## What this task is

Rewrite each project page on arindamtripathi.com so it tells the story of how the work was made, in Ari's own voice, with real media and only things that are true and built. Two Ways of Seeing, Daybook, Trove, Piano Pal and Reframed are done and are the reference pages. Everything else still needs the same treatment.

Read these first, in this order:

1. `CASE_STUDY_GUIDE.md` in the repo: the full rules. The "Rules from the Daybook rewrite", "Rules from the Piano Pal rewrite" and "Rules from the Reframed rewrite" sections hold most of what Ari corrected.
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

Done: **Two Ways of Seeing**, **Daybook**, **Trove**, **Piano Pal** (Dec 11), **Reframed** and **Social Sprints** (Dec 14).

### Work, featured first

| Page | Format now | Known issues |
|---|---|---|
| **Aura Desk** (`projects.ts`) | Old | Off the homepage since Dec 11. Overview repeats the first "What I did" bullet word for word |
| **LIGHT Helmets** (`light-helmets.ts`) | Sections, in progress | Ari's copy pass reached "Extending the pipeline to other shells" on Dec 15. Next are acquisition, real-people testing, and the closing. |
| **Agent-to-3DUI** (`agent-to-3dui.ts`) | Sections | Four question headings and Reflection remain. The hero already uses real headset footage. |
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
| **Social Sprints** (`social-sprints.ts`) | Done | SVSD Honorable Mention, playable prototype, full-screen walkthrough, and feedback from two real catch-ups. |
| AI-assisted Portfolio Platform | Old | Featured |
| TrailTales | Old | Featured |
| Pico Game Jam VR Flight | Old | |
| IntroNUS | Old | |

Suggested order: Agent-to-3DUI copy, LIGHT Helmets when cleared material is available, then the remaining Work and Experiments pages. Aura Desk stays deferred. For the low-priority pages, a lighter version of the structure (Overview, Background, the work, media) is enough.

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

## Reframed notes (Dec 14)

- Page moved to `src/data/reframed.ts` on the section format. Sections: Overview, Background, The Reframed experience (Setting up, Finding the paintings, The hunt), Recognizing the paintings (two diagrams in `reframed-diagrams.tsx`), Showing it to people, Where it stands, References.
- Shows in order: NextNOW Fest (Sept 10–11, with the floor marker), Henson Mania (same version, also with the marker), SVVR #103 in Mountain View (Oct 29, during the Android Dev Summit trip, no marker). The marker was dropped after Henson Mania. The inline clips are Henson Mania footage; visitors in the background are OK with Ari.
- Thesis: say only that Reframed is its basis and inspiration, and name the advisors (Dr. Elizabeth Bonsignore, Dr. Ming Lin). No thesis question, method or "evaluation matrix" on the site.
- Status in Ari's words: Reframed is done in its current form, ported to a Pico headset and to XREAL Aura on Android XR; the learnings go into the thesis; galleries and exhibitions after the degree.
- New hero loop `reframed-hero.mp4` (real headset footage, about 1.2 MB) replaced the captioned `hero-loop`. The home card and /work hover use a stylized cover, `reframed-cover.mp4`: Ari's Great Wave animation on a gallery wall with a museum label, Fuji cut out and lifted off the print. Ari picked this direction (A) from three stills; each project's cover has its own style, so don't copy another project's look. The hero uses `natural: true`. Mobile first load is about 1.2 MB of video plus posters; inline clips load on scroll.
- Dec 14 also: the homepage desktop panel went from 4:3 to 16:10, and the /work hover panel now sizes itself to the media, so nothing is letterboxed. Agent-to-3DUI, Daybook and Trove keep their original thumbnails: Ari asked only for the crop to be fixed, so don't swap a project's thumbnail content without asking.
- Old unused media was removed with `git rm` (hero-loop, thumbnail-loop, cypress-comes-to-life, spatial-anchoring-walkaround, vangogh-overlay-activation, room-five-artworks, room-lab-test).

## LIGHT Helmets notes (Dec 15, in progress)

The canonical page is `/work/light-helmets-scan-to-fitment`. Its copy and media order live in `src/data/light-helmets.ts`. Ari’s copy pass reached **Extending the pipeline to other shells**. Resume with **Acquisition prototypes**, **Testing on real people**, then **Where it stands**. Preview on `localhost:3001`.

- **Recognizing the pads.** The before and after views use the same liner orientation. The finished map is a flat schematic with solid rounded pads, Ari’s original colors and labels, and wearer-relative orientation. Keep the original fitment form, filled maps, proprietary paint key, and source model files out of the public site and publishing commit.
- **Coordinate frames and anatomical landmarks.** The Blender illustrations show the helmet, headform, and first placement. The labels on the figures carry the explanation. The redundant dot legend was removed.
- **Finding the best head position.** Ari learned what to look for by reviewing photos, trying a helmet, and asking his supervisors. Two opaque cutaways and a small looping tilt clip form a single gallery. The 25° nose-up and 15° nose-down limits are the first XL search bounds, illustrated with the Medium Tomahawk and original SK2 facemask. The four-axis animation shows illustrative positions sampled, with no pass or fail marks. The 141-to-zero claim describes one measured rigid-liner comparison. The separate Verification subsection and standalone headform and shell viewer were removed at Ari’s request.
- **Measuring the gap.** Describe several rays from each pad base, the closest hit as the tightest clearance, and pressure-test data as the basis for accounting for pad compression. Use full pad, half pad, and shims. The Blender pair shows one illustrative 20 mm gap before and after adding a pad and shims. Keep pressure-test readings out of the page.
- **Making the fitment map.** C11 is a pad base near the top front of the helmet. The diagram compares three and four individual shims in the same 23.4 mm gap. The modeled pad compression was 4.6 mm and 8.6 mm, respectively. The caption is `C11 uses four shims.` The closing explains why the team also got a simpler map with fewer shims to install.
- **Extending the pipeline to other shells.** The first Medium Tomahawk used the original assembly with separate parts and was checked on a physical helmet and headform. The XL was a handheld scan of the assembled shell, liner, and facemask in one mesh. Ari painted its pad bases and set landmarks for that shell, then repeated the setup for the Apache Lightning Large and XL layouts. The fixed scans did not model shell flex. Describe the maps as a starting point for physical fitting.
- **Source evidence.** The local `docs/projects/light-helmet/` archive contains the scan logs, reports, and source models. `XL_PIPELINE_LOG.md` covers the fused scan and landmark work, and `XL_PAD_AWARE_FINAL_REPORT.md` covers C11 and the map alternatives. The full configurator GLB is a local source file. Publish only the selected figure exports.

## Deferred: Aura Desk

Page data: the Aura Desk entry in `src/data/projects.ts`, old format, off the homepage since Dec 11. Known issue: its Overview repeats the first "What I did" bullet word for word. `WEBSITE_TODO.md` D6 wants a real capture of a widget anchored to the desk as the hero (a cleared image or short clip), and explains the device constraints.

**Project folders (confirm with Ari):** `C:\Users\Ari\Documents\Projects\android-hack-2026` and `AuraMarkerTest`. Memory and `/areas/awe-2026.md` cover the Project Aura hackathon at AWE USA 2026 (June 15–18, Long Beach), where Ari earned Google Trusted Developer status.

**Ask Ari first (voice notes are fine):**
1. What Aura Desk is now versus what was built at the AWE hackathon.
2. Which widgets and voice requests actually run today, and on which device.
3. What can be shown publicly from pre-release hardware, and whether there is footage.
4. Why a desk: where the idea came from.
5. A short closing in his words.

Same working style as Piano Pal and Reframed: sweep the folder with cheap read-only sub-agents, draft, have Ari read it on `localhost:3000`, apply every dictated point, then update Ask Ari and these docs.
