# Website To-Do · Updated 11 December 2026
_Backlog from the 24 Nov 2026 live-site audit, recruiter review, and the follow-up Unslop review of the published site._
_Full evidence, scores and screenshots: [Claude outputs/portfolio-audit-2026-11-24/REPORT.md](Claude%20outputs/portfolio-audit-2026-11-24/REPORT.md)._
_Hallmark findings use the F and D identifiers from the [26 Nov 2026 audit](audit/portfolio-2026-11-26/README.md)._

**Target roles:** XR engineering · creative technology · UX engineering · human-centered AI.
**The one-line problem:** the site's flow says "generalist with some XR", but the applications say "XR and creative tech". Lead with XR, show proof, and cut the dilution.

The [December audit and verification](audit/portfolio-2026-12-11/REPORT.md) covers the deployed fixes in `85ed17a` and the [playback and logo follow-up](audit/portfolio-2026-12-11/REPORT.md#follow-up-fixes--11-december-2026) in `5100275`. The owner retained the visitor counter’s +300 offset. No change to the displayed total is planned.

## P1 · Do first

Fix failures on the primary visitor path, put evidence on the flagship’s first screen, and confirm first-paint behavior before broader polish.

### 1. Make the first visit reliable

- [ ] **Reframed first paint.** The hero now has a static poster. Re-measure LCP with slow scripts against the 24 Nov baseline of 6.2 s render delay.

### 2. Make the strongest work easy to evaluate

- [ ] **Agent-to-3DUI first screen (D4).** The cover loop and walkthrough poster both lead with the project name. Lead with a real frame of the palm interaction or floor chart and put the contribution and award beside it. Keep the demo playable from the Overview.
- [ ] **Homepage path to work (D1).** Add a quiet direct link from the hero to Selected Work or a flagship case study. Keep the orange rule and contact action.

### 3. Check the first batch

- [ ] Re-run Lighthouse mobile on Reframed and About after their media fixes. Their 24 Nov baseline performance scores were 53 and 66. Recheck Home on the published build when the first-paint changes go live.

## P2 · Do next

With the first screens working, improve recruiter paths, case-study comprehension, and the issues that show up deeper in the site.

### 4. Clarify positioning and proof

- [ ] **Homepage headline.** Bring XR, spatial computing, or building for glasses into the large headline so visitors see the specialization before reading the supporting copy. Preserve the editorial typography.
- [ ] **One identity everywhere:** make `<title>`/OG match the hero ("Creative technologist, XR & spatial computing"). Currently "HCI, XR & Product Systems".
- [ ] **Work index (D3).** Surface the role or outcome on the first two or three projects and make useful preview information reachable on focus and touch. Keep the editorial rows, filters, and announced result count.
- [ ] **/cv:** show 2–3 public versions (XR/Creative Tech, Applied AI, maybe Software Engineering). Remove PM and UX Research from the public page and send them on request.
- [x] **Reframed (D5, 14 Dec).** The floor-marker photo now sits next to the setup decision it explains (why sessions started at a marker, and why it was dropped).
- [ ] **Aura Desk copy:** the Overview repeats bullet 1 of "What I did" word for word. Rewrite.
- [ ] **L'Oréal copy:** replace "worked on / helped / contributed" with what you owned; define "+24% efficiency" or remove it.
- [ ] **One hero-media rule for all case studies:** real capture if you own it, a typographic card if confidential, never a client logo.
- [ ] **Human-centered AI story.** Make SnaPT easier to discover from Home and clarify how Ask Ari helps a visitor explore the work.
- [ ] Refresh Ask Ari’s knowledge, starter questions, llms.txt, and MCP content as related case studies or positioning changes go live.

### 5. Fix deeper accessibility and measured performance

- [ ] **Counter accessibility.** Recheck the populated footer with a screen reader. The November audit flagged the label on the paragraph. The December scan intercepted the counter request. Keep the displayed numbers unchanged.
- [ ] **About accessible names.** Fix the label-content mismatch on the polaroid buttons and the rotating “directs attention” chip, which the earlier audit found was announced as “affects well-being.”
- [ ] **Project graphic contrast (F5).** Improve the small `Faster` label, which measures 2.85:1, or express the comparison in the caption if the overlay is decorative.
- [ ] Default About's "sound: on" to off.
- [x] **Reframed media (14 Dec).** New 1.2 MB hero loop without captions (was 3.7 MB). At 390 px only the hero clip loads up front; inline clips load on scroll. Unused clips and photos removed.
- [ ] Check whether prioritizing the About portrait or Reframed poster improves LCP in the trace. Apply high fetch priority where it helps.
- [ ] Long cache for `/images/projects/**` (`thumbnail-loop.mp4` is 3 MB with `max-age=0`).
- [ ] Convert the two `.otf` display fonts to WOFF2.
- [ ] A manual NVDA pass through the Experiments bench and the Messages wall.
- [ ] Triage remaining Hallmark text-overlap and content-parity reports outside the verified Home project list.
- [ ] Field Core Web Vitals (PageSpeed or Search Console). The PSI quota was exhausted during the audit.
- [ ] **Historical live homepage blocking.** The 24 Nov live audit recorded a 6.1 s unattributed main-thread task and 6,870 ms mobile TBT. The current local production trace did not reproduce it. Check the published build and retain a trace if it recurs.

## P3 · Polish after the main visitor path

These changes can follow the accessibility, performance, and project-evidence work.

### 6. Refine secondary pages and site details

- [ ] **Work tiers.** Review whether the “More work” split still helps with XR projects already first. Consider “Earlier work” if that describes the group accurately.
- [ ] **Curate earlier XR work.** Add media to ShooT IT, VR Heatstroke, Niantic Spatial AR, and Pico VR Flight, or present them together where a short entry is enough.
- [ ] **Writing (D7).** Shorten the Agent-to-3DUI walkthrough in the summit article and make the case-study link easy to spot. Preserve the article’s distinct material on foldables, accessibility, and continuing a task across devices. Keep the index simple while it contains one article.
- [ ] **About, Contact, CV, and Messages (D10).** Ground About’s headline and object notes in the work and make inline interactions recognizable. Keep Contact and CV easy to reach after reading a case study, with Messages as a personal layer.
- [ ] **Ask Ari drawer (D9).** Replace the sparkle and “Hey, ask me anything” greeting with a plain, portfolio-specific entry point. Add one short line about what it can answer near the existing starter questions and keep reply status and errors near the composer. Check that opening the drawer on narrower desktops leaves the wordmark and navigation readable.
- [ ] **Experiments (D8).** Keep the lab tone and honest status names. Reduce repetitive stamps, tracked caps, shadows, and open arrows. Feature SnaPT or another real exhibit.
- [ ] **Shared labels, tokens, and motion (D11).** Align caption and status styles across Writing, Work, and Experiments. Review shared color literals by role. Preserve the existing reduced-motion posters.
- [ ] **Messages moderation.** Review low-signal posts.
- [ ] Trim case-study meta descriptions to about 155 chars (currently 213–561).
- [ ] **Optional response headers.** Framing protection is deployed. Review a broader CSP, site-wide `X-Content-Type-Options` and `Referrer-Policy`. Drawing responses already use `nosniff`.

## Waiting on evidence or scope

Start collecting inputs alongside P1. Bring cleared flagship visuals into the next case-study pass, then slot new entries by the strength of their evidence.

### 7. Collect project material

- [ ] **LIGHT Helmets internship visuals.** Gather assets cleared for publication for the hero and figures below.
- [ ] **LIGHT Helmets hero and figures (D6).** Lead with a cleared before-and-after head/helmet mesh showing the change from 141 penetrating points to zero. Add a seven-stage pipeline diagram and an ARCore scanner screenshot if available. Use a typographic hero if the project assets cannot be published.
- [ ] **Aura Desk: add real capture (D6).** Lead with a cleared image or short clip of a widget anchored to the desk. A photo of the glasses or a demo of an offline voice request can support it. Explain the device constraints and the limits on public material where applicable.
- [ ] **Thesis.** Either its own case study or a major upgrade to Reframed. Current copy is a single line ("how spatial anchoring affects messaging and learning"). Needs: research question, method, study status, advisors (Prof. Ming Lin, Dr. Beth Bonsignore), and any results or exhibitions.

For new projects, collect a pitch, date and context, team and role, technical decisions, outcome, public media, and links. The project content lives in `src/data/projects.ts` and the related About, CV, and Home data files.

## Completed

- [x] **Uncropped video previews (11 Dec).** Homepage videos and their posters keep the entire frame. Shared project clips and Work hover videos also fit inside their frames without cropping.
- [x] **Homepage credentials line (11 Dec).** Removed the short education and employment line beside “Start a conversation” from the homepage and its Markdown version.
- [x] **Selected Work refresh (11 Dec).** Home features Reframed, Agent-to-3DUI, Piano Pal, Daybook, and Trove, in that order. Chromium verified the desktop list and mobile cards at 390, 768, and 1440 px. All five posters decoded and displayed, including in the mobile layout at 390 px with JavaScript disabled.
- [x] **Agent-to-3DUI cover controls.** Play and Pause now sit above the artwork’s subtitle on Home and the case study. Verified both states at 320, 390, 768, 1024 and 1440 px, including touch and keyboard operation.
- [x] **Home preview requests.** At 1024 and 1440 px neither logo loaded before interaction. Hovering Aura Desk loaded Android XR and focusing the helmet project loaded LIGHT Helmets. Both logos appeared at 390 px, including after resizing and with JavaScript disabled.
- [x] **Blocked autoplay and poster review (11 Dec).** With ordinary motion settings and automatic playback denied, Home, Agent-to-3DUI, Reframed and SnaPT showed posters and Play controls at 390 and 1440 px. Manual playback worked on Agent-to-3DUI at 390 px.
- [x] **Home project parity (11 Dec).** Mobile and desktop showed the same four project destinations in the same order.
- [x] **Work without JavaScript.** The deployed HTML contains all 18 project links. Filter history, refresh and navigation back from a project passed.
- [x] **Daybook and Trove accessibility.** Fixed contrast on all nine Daybook labels and verified keyboard scrolling for both diagrams at 320 px.
- [x] **Chat and guestbook validation.** Regression tests cover malformed input, request sizes, chat history limits, guestbook outages and drawing removal.
- [x] **Portfolio privacy and framing.** The footer, chat and guestbook link to the separate portfolio notice. The deployed site restricts framing to the same origin.
- [x] **Immerse the Bay status.** [Piano Pal](https://arindamtripathi.com/work/piano-pal) is published. `ARILLM.md` and the December updates in `ARILLM_PROGRESS.md` confirm the event is over.

- [x] **Media playback.** SnaPT has hero and inline posters. Reframed and SnaPT loops support keyboard play and pause, respect reduced motion and defer offscreen downloads.
- [x] **Skip link (F4) and case-study metadata.** Tab and Enter move focus to main. The description-list checks passed on all 18 affected pages.
- [x] **Privacy metadata.** Both privacy pages have canonical URLs. All 36 sitemap entries matched the generated page canonicals.
- [x] **Branded 404.** The project gallery opened with 25 links. Escape restored focus to Explore projects.

- [x] **Two Ways of Seeing (Dec 2026).** The INST760 Data Visualization project for Prof. Keke Wu (the "Kiki Wu class work" item) is in Experiments at /experiments/two-ways-of-seeing, with the YouTube video linked, Ask Ari knowledge and starters. Friends are not named on the page. The YouTube description should link back to the page once it is live.

- [x] **New case studies (Dec 2026).** Piano Pal, Daybook and Trove are in Work (Piano Pal and Daybook in the top tier) and Social Sprints is in Experiments, with Ask Ari starters and knowledge. Social Sprints is the SVSD entry. Daybook needs a real photo of the Kindle on the desk when one exists.

- [x] **Mobile homepage first paint.** Chrome at 4× CPU confirmed the headline, intro, CTA, and Selected Work heading are visible with external scripts held. The previews keep their posters and start playback when nearly fully visible. Local production Lighthouse LCP improved from 3.7 s to 3.4 s with zero preview video requests at startup. [Before and after](audit/portfolio-2026-11-26/README.md#mobile-homepage-first-paint)
- [x] **Mobile navigation (F3).** Escape closes the menu and returns focus to its toggle. Tab follows link order, and leaving the header closes the menu. Verified at 320 and 390 px. [Keyboard checks](audit/portfolio-2026-11-26/menu-hero-browser-verification.json) · [Hallmark rerun](audit/portfolio-2026-11-26/hallmark-menu-hero.txt)
- [x] **Android Dev Summit + the hackathon there.** Published the [Agent-to-3DUI case study](https://arindamtripathi.com/work/agent-to-3dui) and [summit article](https://arindamtripathi.com/writing/android-dev-summit-2026), added a link from Aura Desk, and added the award to About and Ask Ari.
- [x] **Earlier XR lineup.** Agent-to-3DUI, Reframed, Aura Desk, and LIGHT Helmets led Home and Work before the Selected Work refresh. The L’Oréal planning suite moved out of Home’s Selected Work.
- [x] **Messages wall.** Ari’s pinned notes appear first, including the new note about the floor chart.
- [x] **Mobile Ask Ari focus (F1).** The sheet keeps Tab and Shift+Tab inside, makes the covered page inert, and restores focus on dismissal. Verified at 390 px and across the desktop breakpoint.
- [x] **Homepage without JavaScript (F2).** The headline, project previews, and contact link stay visible. Verified at 390 and 1280 px with JavaScript disabled, including navigation to Contact.
- [x] **Focus ring contrast (F6).** A shared focus token raises the ring from 1.93:1 to 3.74:1 on cream and clears 3:1 on the light and dark surface tokens. The Hallmark homepage rerun cleared gate 26a.
- [x] **Narrow-screen labels (D2).** Ask Ari, View all work, and the latest-writing title fit on one line at 320 px. Start a conversation fits at 768 px. The Hallmark homepage rerun cleared gates 49a and 49b.
- [x] **Tablet wordmark (D2).** Compact header gutters from 768 to 849 px give the full name room beside the existing navigation. Verified at 768 px and on both sides of the responsive breakpoints. [Tablet screenshot](audit/portfolio-2026-11-26/screenshots/tablet-wordmark-768-after.jpg)
