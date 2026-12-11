# Portfolio audit: arindamtripathi.com

> **Historical audit.** The December release addressed video loading, description lists and privacy metadata. Q6 concerns the counter’s accessible name, separate from the accepted +300 offset. See the [11 December verification report](../../audit/portfolio-2026-12-11/REPORT.md) for current results.


**Date:** 24 Nov 2026 · **Scope:** live site only. I read no repo code or résumé before judging, and changed nothing.
**Target roles:** XR engineering, creative technology, UX engineering, human-centered AI.
**Method:**
- **Pass 1** used the `portfolio-audit` rubric (hey-stefan). It was written for designers, so I re-weighted it for engineering-leaning roles.
- **Pass 2** applied Impeccable's critique rubric (Nielsen heuristics and design specificity) by hand: `⚠️ DEGRADED: single-context`. Its detector binary was not run (see Run notes).
- **Pass 3** followed `web-quality-audit` (Addy Osmani), using Lighthouse 12 run locally in headless Chrome plus in-browser checks.

Screenshots are in this folder; filenames are referenced inline as `[NN]`.

---

## Scorecard

| Pass | Score | One-line verdict |
|---|---|---|
| 1. Recruiter / hiring manager | **27 / 40** | Strong builder, weakly evidenced: the best proof (Reframed footage, the Aura hardware) is under-shown, and positioning is diluted |
| 2. Design critique (Nielsen, 8 applicable) | **21 / 32** | Authored, warm and specific. Inconsistent case-study media and a few motion choices tax the visitor |
| 3. Lighthouse, mobile (home / Reframed / About) | Perf **56 / 53 / 66** · A11y **96 / 89 / 96** · BP **100** · SEO **100** | Clean on a11y, SEO and best practices. Mobile performance is the one real technical problem |
| 3. Lighthouse, desktop (home) | Perf **93** · A11y 96 · BP 100 · SEO 100 | Fine on desktop |

---

## Strengths worth preserving

These carry the site's personality. Don't sand them down while fixing the rest.

1. **The type system and palette.** A grotesk paired with an italic serif on the verbs ("I *design* and *build*"), on a warm paper background with one burnt-orange accent. It looks authored, not templated `[01]`.
2. **Reframed is a model case study.** It has 5 captioned videos and 5 room photos, the figures carry the narrative, and it ends with a concrete outcome (50+ visitors, NextNOW Fest). This is the bar for every other page `[07][16]`.
3. **The Experiments "bench".** It is a draggable canvas with a pen, a stamp, a folded note, and arrow-key panning. Recruiters will remember it `[10]`.
4. **Builder signals few portfolios have:** Ask Ari (an AI chat with suggested prompts) `[13]`, the Messages wall, the live visitor counter, `llms.txt`, a sitemap with 27 URLs, and an MCP endpoint. For human-centered AI roles, the site itself is evidence.
5. **Hard, specific engineering claims on the LIGHT page**, such as "52,052 seating poses searched" and "141 → 0 penetrating points". This is exactly the depth an XR or engineering interviewer probes for.
6. **About page craft.** Interactive word chips, a polaroid grid, a real portrait with good alt text `[11]`.
7. **Technical hygiene.** All 27 sitemap URLs return 200, every page has a unique title, description, canonical and OG image, JSON-LD is on case studies, layout shift (CLS) is 0, there are no third-party requests, and HSTS is on.

---

## Critical issues

### C1. Twelve of fourteen case studies show no real work
**Evidence:** I parsed every `/work/*` page.

| Page | Real images | Video |
|---|---|---|
| reframed-passthrough-ar | 5 | 5 |
| light-helmets-scan-to-fitment | 0 (logo ×2) | 0 |
| loreal-ml-planning-suite | 0 (wordmark) | 0 |
| **aura-desk-android-xr** | **0** | **0** |
| shoot-it, vr-heatstroke, niantic-spatial-ar, trailtogether, shopeepay, smartphone-wellbeing, music-transcription, media-framing, loreal-analytics, sp-digital | 0 | 0 |

The hero panels are either generated title cards (Aura Desk `[06]`, ShooT IT `[09]`) or client logos (LIGHT `[08]`, L'Oréal `[04]`).

**Why it's critical:** the portfolio-audit rubric weights "work is the hero" high, and for XR roles it matters even more. **Aura Desk is the headline claim** (pre-release Android XR glasses, Google Trusted Developer), and its page has no photo of the glasses, the desk or a widget. A hiring manager reads "built on unreleased hardware" and sees a gradient.

**Not a nag about NDA work:** L'Oréal, SP Digital and similar pages are fine as they are. The fix is about *your own* XR projects, where you own the footage.

### C2. Mobile homepage is blocked for about 7 seconds
**Evidence (Lighthouse mobile, 4× CPU throttle, homepage):**
- Total Blocking Time **6,870 ms**; Time to Interactive 8.4 s.
- One **6,136 ms unattributed long task**, starting at about 1.3 s.
- Main-thread "Other" work: 8.1 s.
- Desktop: TBT 210 ms.

**Hypothesis (needs a trace):** "Unattributed" plus "Other" usually means style, layout or paint work, not a script bundle. Candidates:
- the hero headline's clip-reveal
- the blurred aura-blob layers in the project preview tiles (`logo-tile_auraBlobs`)
- the split-flap visitor counter

Record a DevTools Performance trace at 4× CPU throttle to confirm before changing anything.

**Why it's critical:** a recruiter opening your link on a phone gets a page that ignores taps for seconds.

### C3. Positioning is diluted at every decision point
- **Homepage** says creative technologist in XR `[01]`, but the `<title>` says "HCI, XR & Product Systems".
- **/work** opens on "ML Planning Suite", "Smartphone Use & Mental Wellbeing", "ShooT IT (2022)" and "Music & Lyrics Transcription (2022)". **Reframed and Aura Desk sit under "MORE WORK"**, as items 5 and 6 of 14 `[05]`.
- **/cv** offers five CVs: Creative Technologist/XR, Applied AI Builder, UX Research, Software Engineering, and **Product Management** `[12]`. A recruiter for an XR role sees you also pitching PM.
- **Homepage Selected Work** gives one of four slots to the L'Oréal planning suite. It is the thinnest case study (three vague bullets: "worked on", "helped", "contributed") and its preview is a logo card `[04]`.

---

## Quick wins (under an hour each)

| # | Change | Where | Why |
|---|---|---|---|
| Q1 | Reorder /work so Reframed, Aura Desk and LIGHT lead the default "All" view, and drop the "MORE WORK" split, or put XR first | /work | Your target roles see their evidence first |
| Q2 | Make Reframed's real footage (`thumbnail-loop.mp4`, already on the homepage) the **default** desktop preview, not Aura's title card. Today desktop visitors only see it if they hover Reframed | Home, Selected Work `[03]` | Real footage of a real person in a headset `[15]` beats any generated card |
| Q3 | Stop preloading `loreal-wordmark.png` and `light-helmets.svg` on the homepage (`<link rel=preload as=image>`), since they are hover-only | Home `<head>` | Frees bandwidth for the hero |
| Q4 | Add `fetchpriority="high"` to the About portrait and the Reframed hero poster | /about, /work/reframed | Lighthouse flags LCP discovery on both |
| Q5 | Remove the duplicated sentence: Aura Desk's Overview repeats bullet 1 of "What I did" word for word | /work/aura-desk-android-xr | Duplicated copy reads as auto-generated |
| Q6 | Fix the `aria-label` on the visitor-counter `<p>` (prohibited ARIA, flagged on every page). Use `role="img"` or a visually-hidden span | Footer, site-wide | Lighthouse a11y fail on all pages |
| Q7 | Fix `label-content-name-mismatch`: the polaroid buttons' `aria-label`s ("Looking closer — reveal note") don't contain their visible caption. Do the same for the rotating "directs attention" chip, whose screen-reader text is "affects well-being" | /about | WCAG 2.5.3 |
| Q8 | Fix the role/team/timeline `<dl>`: `dt`/`dd` are wrapped in divs Lighthouse won't accept | Every case study | A11y 89 → about 95 on case studies |
| Q9 | Brand the 404. It is the stock Next.js "404 · This page could not be found" `[17]` | Any bad URL | It's the one place the personality vanishes |
| Q10 | Trim case-study meta descriptions (Aura 401 chars, Media Framing 561) to about 155 | Case-study `<meta name=description>` | Search snippets get cut mid-sentence |

---

## Content and positioning recommendations

1. **Pick one headline identity per surface.** The hero line is good. Make the `<title>` and OG text match it ("Arindam Tripathi — Creative technologist, XR & spatial computing"), and keep HCI as the method, not the title.
2. **CV page:** lead with XR/Creative Tech, keep Applied AI and Software Engineering, and hide UX Research and PM from the public page (send them on request). Five public variants signal "still deciding".
3. **Aura Desk needs proof, not prose.** Ranked by effort:
   - (a) one photo of the glasses on your desk
   - (b) a 10-second through-the-lens capture of the widgets
   - (c) a short clip of a voice request being handled offline

   Even a phone photo through the lens beats the title card. If the hardware is under NDA for visuals, say so in one line on the page, as L'Oréal does.
4. **LIGHT Helmets:** this is your strongest engineering story, and the page is all text. One diagram of the 7 stages, or a before/after interference render (141 → 0), would carry it. You built an ARCore Depth head-scanner too, which is XR evidence. Show a capture.
5. **ShooT IT, VR Heatstroke, Niantic Spatial AR, Pico VR Flight** are four more XR projects with zero media. If footage exists, add it. If it doesn't, merge them into one "Earlier XR work" page with a single image each, and cut the count. 14 + 5 projects with 2 visual ones means the average reads as text.
6. **L'Oréal:** replace "worked on / helped / contributed" with what you owned, and explain "+24% efficiency" (efficiency of what?). An unexplained metric weakens credibility more than having no metric.
7. **Messages wall:** it's charming, but recruiters will read it. Pin your own notes first and moderate low-signal posts.

---

## Pass 1: Recruiter audit (portfolio-audit rubric, 1–5)

| Category | Score | Verdict |
|---|---|---|
| 10-Second Gut Check | 4 | Confident, custom type and palette. The hero takes about 3 s to reveal on mobile (LCP render delay 3,075 ms) |
| Work Is the Hero | 2 | The homepage is a text list plus one preview pane, and 12 of 14 case studies have no real visuals |
| Ruthless Curation | 2 | 14 projects, 5 experiments and 5 CVs. XR flagships are buried on /work. The homepage features the thinnest case |
| Storytelling & Framing | 3 | Reframed's captioned-figure narrative is excellent. The others follow a template (Overview / What I did / Outcomes) with some vague verbs |
| Ambition & Scope | 4 | Pre-release Android XR, Google Trusted Developer, 52k-pose solver, thesis showcase, plus a site that is itself a product |
| Soul & Uniqueness | 4 | The bench, the wall, About chips, polaroids, sound. Clearly one person made this |
| Portfolio as Product | 3 | Clear IA and a strong Contact page. Eight nav items plus Ask Ari, no skip link, and slow mobile interactivity |
| Builder Signals | 5 | Ask Ari, MCP/llms.txt, a Chrome Web Store extension (SnaPT), a live counter: rare and genuine |
| **Total** | **27 / 40** | |

**Hiring-manager gut check, written as the hiring manager:** "Good taste, clearly ships things, and the Reframed clip is exactly what I want to see. Then I click Aura Desk, the reason I'd call him, and there's nothing to look at. I'd still reach out for a creative-tech role, but I'm going on faith for the XR depth."

---

## Pass 2: Design critique (Impeccable rubric, hand-applied)

`⚠️ DEGRADED: single-context (Impeccable's detector requires a downloaded binary; not run)`

**Design specificity verdict: PASS.** The homepage, Experiments, About and Messages could not be swapped onto another person's site. The weakest, most template-like surface is the **case-study template**: a hero card, a 4-cell meta grid, Overview / What I did / Outcomes, and big stat numerals. That is also where most recruiter time goes.

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | Active-nav underline, "14 projects", status tags are good. The hero shows a blank band while it reveals `[02][14]` |
| 2 | Match with real world | 3 | Jargon is undefined for recruiters ("per-station pad-and-shim prescription", "HCIM") |
| 3 | User control & freedom | 2 | 5 autoplaying looped videos on Reframed with no pause control (WCAG 2.2.2). About defaults to "sound: on" |
| 4 | Consistency & standards | 2 | Case-study hero media mixes three systems: real video, generated title cards, client logos |
| 5 | Error prevention | 3 | The wall says notes pass an automatic check first |
| 6 | Recognition over recall | 3 | The bench explains itself ("drag to look around · cards move · arrow keys pan") |
| 7 | Flexibility & efficiency | n/a | Portfolio surface |
| 8 | Aesthetic & minimalist | 3 | Restrained and coherent. Navigation is crowded (7 links + CV + Ask Ari) |
| 9 | Error recovery | 2 | Stock Next.js 404 `[17]` |
| 10 | Help & documentation | n/a | Portfolio surface |
| **Total** | | **21 / 32** | |

**Priority design issues**
- **[P1] Inconsistent case-study media.** Define one hero rule: real capture if you own it, a typographic card if confidential, never a logo. *Command: `/impeccable polish`*
- **[P1] Reveal animations gate content.** Headings on Home, Work, Experiments and About use a clip-reveal, and while it runs the subtitle overlaps the clipped heading `[05]`. Show text immediately and animate *after* first paint, or shorten it. *`/impeccable animate`*
- **[P2] Autoplay video without a pause control** on Reframed (and the homepage loop). Add a pause toggle and honour `prefers-reduced-motion`. *`/impeccable harden`*
- **[P2] Focus ring contrast.** The 2 px orange outline `rgb(255,153,50)` on `#F5F4ED` is about **1.9 : 1**, below the 3 : 1 non-text contrast minimum. Darken it to the burnt-orange used for italics. There is also no skip link. *`/impeccable harden`*
- **[P3] Sound default.** Make About's "sound: on" default to off. People open portfolios in open-plan offices.

**Personas**
- **Recruiter, phone, 30 seconds:** The hero is revealing for about 3 s, then taps don't respond until about 8 s (TTI). They scroll to Selected Work, see a Reframed thumbnail (good) `[15]`, open Aura Desk and find no imagery.
- **XR engineering lead, desktop:** Goes to /work, sees an ML planning tool first, has to scroll to "More work" to find XR, and finds Reframed excellent. Aura Desk and ShooT IT have no media to judge.
- **Keyboard / screen-reader user:** Focus is visible but faint, and there is no skip link. Polaroid buttons announce a different name than their caption, and the rotating chip's announced text doesn't match its visible text.

---

## Pass 3: Web quality (web-quality-audit)

### Evidence
| Signal | Conditions | Result | Source |
|---|---|---|---|
| Perf / A11y / BP / SEO | `/`, mobile, Lighthouse 12, local headless Chrome | 56 / 96 / 100 / 100 | Lighthouse |
| Perf / A11y / BP / SEO | `/`, desktop preset | 93 / 96 / 100 / 100 | Lighthouse |
| Perf / A11y | `/work/reframed-passthrough-ar`, mobile | 53 / 89 | Lighthouse |
| Perf / A11y | `/about`, mobile | 66 / 96 | Lighthouse |
| LCP | `/` mobile | 3.7 s: hero paragraph, **render delay 3,075 ms** | Lighthouse |
| LCP | Reframed mobile | 8.5 s: hero video poster, **render delay 6,212 ms**, no `fetchpriority` | Lighthouse |
| LCP | About mobile | 5.1 s: portrait, load time 3,201 ms | Lighthouse |
| TBT | `/` mobile | **6,870 ms** (one 6.1 s unattributed task) | Lighthouse |
| CLS | all | 0 | Lighthouse |
| Page weight | `/` · Reframed | 3.5 MB (3.0 MB is one loop video) · **15.7 MB** | Lighthouse, curl |
| Links | 27 sitemap URLs + 5 CV PDFs + nav | all 200; unknown URL → 404 | fetch |
| Field data (CrUX) | n/a | PageSpeed API quota exhausted; no field data collected | — |

### High priority
- **[Perf] Mobile main-thread block on the homepage** (C2 above). *Fix:* profile, then remove or defer the offending effect on coarse-pointer or low-power devices.
- **[Perf] Reframed weighs 15.7 MB on mobile.**
  - The room photos are served as full-size JPEGs with no `srcset`. Lighthouse estimates **1.5 MB** savings (1,083 KiB from responsive sizing, 623 KiB from AVIF/WebP).
  - Five autoplaying MP4s load on mobile.

  *Fix:* run the room photos through `next/image`, which the About page already uses. Lazy-start the videos below the fold, and serve a lower-bitrate mobile rendition.
- **[Perf] The hero reveal delays LCP** on Home (3.1 s render delay) and Reframed (6.2 s). *Fix:* paint the hero text and poster immediately and animate after first paint.

### Medium
- **[A11y]** `aria-prohibited-attr` on the visitor counter (all pages). `definition-list` / `dlitem` on case-study meta. `label-content-name-mismatch` on /about.
- **[A11y]** Autoplay loops with no pause control (WCAG 2.2.2). Focus ring at 1.9 : 1 (WCAG 1.4.11). No skip link.
- **[Perf]** `thumbnail-loop.mp4` (3.0 MB) has `Cache-Control: max-age=0`. Give `/images/projects/**` a long cache lifetime.
- **[Perf]** Two display fonts ship as `.otf` (about 24 KB each with Brotli), not WOFF2. Converting saves roughly 20–30% on each.
- **[SEO]** Case-study meta descriptions run 213–561 chars. `/privacy-policy` has no canonical.

### Low
- The analytics script `/df0ab8fd2d6465a2/script.js` has a short cache lifetime (it's first-party, so this is fine to leave).
- No CSP, `X-Content-Type-Options` or `Referrer-Policy` headers. This is a static portfolio, so it's low risk, but it's a single Vercel config block.
- Legacy JS polyfills in `255-*.js` (about 12 KB).

### Verification still pending
- A DevTools Performance trace to attribute the 6.1 s task.
- Field Core Web Vitals (CrUX/PageSpeed) once the API quota resets, or from Search Console.
- A manual screen-reader pass (NVDA) through the bench and the wall.

---

## Prioritized improvements (impact × effort)

| Rank | Improvement | Impact | Effort | Pass |
|---|---|---|---|---|
| 1 | Add real capture to **Aura Desk** (photo, through-lens clip) | Very high | Low–Med | 1, 2 |
| 2 | Reorder /work to lead with XR; feature Reframed footage as the default homepage preview (Q1, Q2) | High | Low | 1 |
| 3 | Find and fix the 6.1 s mobile main-thread task on Home | High | Med | 3 |
| 4 | Remove the reveal delay on hero text (LCP render delay 3–6 s) | High | Low–Med | 2, 3 |
| 5 | Trim public CVs to 2–3 XR/creative-tech/AI variants; align the `<title>`/OG with the hero | Med–High | Low | 1 |
| 6 | Visuals for LIGHT (pipeline diagram, 141→0 render, ARCore scanner capture) | High | Med | 1 |
| 7 | Reframed image pipeline (`next/image`, AVIF, lazy video): −1.5 MB+ | Med | Low | 3 |
| 8 | A11y fixes Q6–Q8, focus-ring contrast, skip link, video pause toggle | Med | Low | 2, 3 |
| 9 | Consolidate the media-less XR projects (ShooT IT, Heatstroke, Niantic, Pico) or add media | Med | Med | 1 |
| 10 | Rewrite the L'Oréal bullets with owned outcomes; define "+24% efficiency" | Med | Low | 1 |
| 11 | Branded 404; meta-description trims; cache headers; WOFF2 | Low | Low | 2, 3 |

---

## Run notes
- **Skills.** `portfolio-audit` and the `web-quality-skills` set were vetted (Markdown plus one read-only shell script) and installed to `.claude/skills/`. **Impeccable was not installed.** Its launcher downloads and runs a prebuilt binary from GitHub releases (checksum-verified), and the skill ships edit hooks. I applied its `critique.md` and `critique-rubric.md` methodology by hand, so its deterministic detector and overlay did not run.
- **Browser timing.** In-browser timings came from a background (hidden) pane, which throttles animation, so the blank-hero screenshots `[02][05][14]` exaggerate the reveal. The timing numbers in this report come from Lighthouse in real headless Chrome instead.
- **Ask Ari.** I opened it but did not send it any messages.
