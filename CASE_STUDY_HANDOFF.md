# Case study rewrite: handoff

_For any chat picking up the portfolio case-study rewrites on arindamtripathi.com. Written Dec 5, 2026, after Daybook and Trove were rebuilt._

## What this task is

Rewrite each project page on arindamtripathi.com so it tells the story of how the work was made, in Ari's own voice, with real media and only things that are true and built. Two Ways of Seeing, Daybook and Trove are done and are the reference pages. Everything else still needs the same treatment.

Read these first, in this order:

1. `CASE_STUDY_GUIDE.md` in the repo: the full rules. The "Rules from the Daybook rewrite" section holds most of what Ari corrected.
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
| Looping clip | media `kind: "video"`, MP4 + poster + width/height. Renders with `MotionClip` at its own aspect ratio, hover-only Pause, tall clips centred |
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

No Reflection, no "How I used AI", no conclusion, no question headings.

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
- Hand Ari the commands: `npm.cmd run build`, then `git add -A`, `git commit -m "..."`, `git push origin master`. Build first, and don't push if it fails.

## Page queue

Done: **Two Ways of Seeing**, **Daybook**, **Trove**.

### Work, featured first

| Page | Format now | Known issues |
|---|---|---|
| **Piano Pal** (`piano-pal.ts`) | Sections | Top-tier page. 7 question headings, Reflection. Immerse the Bay project with a teammate (don't name people without Ari's OK) |
| **Reframed** (`projects.ts`) | Old | Featured #2, Ari's HCIM thesis. Connect the exhibition image to an implementation decision (D5). Page weight 15.7 MB on mobile: compress media |
| **Aura Desk** (`projects.ts`) | Old | Featured #3. Overview repeats the first "What I did" bullet word for word |
| **Light Helmets** (`projects.ts`) | Old | Featured #4 |
| **Agent-to-3DUI** (`agent-to-3dui.ts`) | Sections | 4 question headings, Reflection. Hero should lead with a real frame, not the project name (D4). Mobile cover control overlaps baked-in subtitle |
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
| **SnaPT** (`projects.ts`) | Sections | Featured #1. Ari rewrote it himself, so it's a voice sample: only a light pass (Reflection, hero poster that shows blank beige before the video loads) |
| **Social Sprints** (`social-sprints.ts`) | Sections | SVSD competition entry. 6 question headings, Reflection |
| AI-assisted Portfolio Platform | Old | Featured |
| TrailTales | Old | Featured |
| Pico Game Jam VR Flight | Old | |
| IntroNUS | Old | |

Suggested order: Piano Pal, Reframed, Aura Desk, Agent-to-3DUI, Light Helmets, Social Sprints, then the rest of Work, then Experiments. For the low-priority pages, a lighter version of the structure (Overview, Background, the work, media) is enough.

## After each page

Update Ask Ari's knowledge, starter questions, `llms.txt` and MCP content if the page's facts changed (see `src/lib/arillm/`). Add any new rule Ari sets to `CASE_STUDY_GUIDE.md`.
