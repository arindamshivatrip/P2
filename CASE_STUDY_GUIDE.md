# Case Study Writing Guide

_Written Dec 2026 from the rounds of edits on Two Ways of Seeing (`src/data/two-ways-of-seeing.ts`), where Ari rewrote a first draft section by section. That page is the reference example. Use this guide for any case study that needs to sound like Ari wrote it, and to fix the older pages._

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

## Pages to revisit with this guide

Per `WEBSITE_TODO.md` and the current data files, these pages still use question headings, Reflection sections, or have known copy issues: Piano Pal, Daybook, Trove, Social Sprints, Agent-to-3DUI, Aura Desk (its Overview repeats its first "What I did" bullet), the L'Oréal pages ("worked on / helped / contributed"), and Reframed. Do them one at a time, and check each with Ari before moving to the next.
