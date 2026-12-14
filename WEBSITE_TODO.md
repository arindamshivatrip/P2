# Website To-Do · Updated 14 December 2026
_Backlog from the 24 Nov 2026 live-site audit, recruiter review, and the follow-up Unslop review of the published site._
_Full evidence, scores and screenshots: [Claude outputs/portfolio-audit-2026-11-24/REPORT.md](Claude%20outputs/portfolio-audit-2026-11-24/REPORT.md)._
_Hallmark findings use the F and D identifiers from the [26 Nov 2026 audit](audit/portfolio-2026-11-26/README.md)._

**Target roles:** XR engineering · creative technology · UX engineering · human-centered AI.
**The one-line problem:** the site's flow says "generalist with some XR", but the applications say "XR and creative tech". Lead with XR, show proof, and cut the dilution.

The [December audit and verification](audit/portfolio-2026-12-11/REPORT.md) covers the deployed fixes in `85ed17a` and the [playback and logo follow-up](audit/portfolio-2026-12-11/REPORT.md#follow-up-fixes--11-december-2026) in `5100275`. Ari retained the visitor counter’s +300 displayed-total offset. This pass records work through 14 Dec; production checks for the latest changes remain pending.

## P1 · Do first

Fix failures on the primary visitor path, put evidence on the flagship’s first screen, and confirm first-paint behavior before broader polish.

### 1. Make the first visit reliable

- [x] **Reframed first paint measured (14 Dec).** Lighthouse 13.6 measured a 5.7 s mobile LCP under DevTools throttling at 300 ms request latency, 1.5 Mbps download and 4× CPU, with 22 ms element render delay. A standard mobile run measured 5.2 s LCP and 316 ms render delay. The original 6.2 s render delay came from a different November setup, so compare the traces before attributing the difference.

### 2. Make the strongest work easy to evaluate

- [x] **Agent-to-3DUI first screen (D4, 14 Dec).** The case study leads with real XREAL Aura palm-interaction footage, with role and award beside it. Overview keeps the full demo playable and uses a real floor-chart frame. New cuts are taken from footage already published on the site.
- [x] **Homepage path to work (D1, 14 Dec).** The hero links to Selected Work and retains the contact action and orange rule.

### 3. Check the first batch

- [x] Re-ran Lighthouse 13.6 mobile against the published site on 14 Dec. Scores and LCP were Reframed 77 / 5.2 s, About 72 / 5.2 s, and Home 83 / 4.5 s. Home TBT was 130 ms. This single lab sample did not reproduce the historical 6.1 s homepage task. Results are from the pre-change published build.
- [x] **Local production preview (14 Dec).** The Home hero shortcut moves keyboard focus to Selected Work. At 390 px, the Work preview disclosure opens and the XR filter changes the result count from 18 to 7. Agent-to-3DUI fits at mobile and desktop widths, with the award beside the footage at 1440 px and a real poster and native playback controls in Overview.
- [x] **Publishing checks on local production preview (14 Dec).** Agent-to-3DUI and Reframed agree across HTML and Open Graph metadata, CreativeWork JSON-LD, Work, Markdown and its `Link` header, sitemap, `llms.txt` and `llms-full.txt`, public search, and MCP.
- [ ] Recheck Home, About, Reframed, and the changed pages on the production deployment after this batch ships. PageSpeed Insights returned HTTP 429, so field Core Web Vitals remain unavailable.

## P2 · Do next

With the first screens working, improve recruiter paths, case-study comprehension, and the issues that show up deeper in the site.

### 4. Clarify positioning and proof

- [x] **Homepage headline (14 Dec).** The large headline now names XR experiences and keeps the existing three-line editorial treatment.
- [x] **One identity everywhere (14 Dec).** Site title, Open Graph description, and Twitter metadata now match the creative technologist, XR and spatial computing positioning.
- [x] **Work index (D3, 14 Dec).** The first three rows show role and outcome with a keyboard- and touch-operable Preview disclosure. Project links, desktop previews, filters, and the announced result count remain in place.
- [x] **/cv (14 Dec).** The public page and agent Markdown list XR / Creative Tech, Applied AI, and Software Engineering. Existing PM and UX Research PDF URLs still work directly and are not linked from the public list.
- [x] **Reframed (D5, 14 Dec).** The floor-marker photo now sits next to the setup decision it explains (why sessions started at a marker, and why it was dropped).
- [ ] **Aura Desk copy deferred (14 Dec, at Ari’s request).** No rewrite or new media was added in this pass.
- [x] **L’Oréal planning-suite copy (14 Dec).** The case study and Ask Ari name Ari’s role leading two developers and the suite’s rollout to 200+ analysts and planners in 10+ APAC markets. Removed the undefined 24% efficiency figure and replaced the client logo with an unbranded typographic cover.
- [ ] **One hero-media rule for all case studies.** Continue reviewing older case studies for real capture when it can be shown and unbranded typographic covers for confidential work. The L’Oréal planning suite now uses the typographic cover.
- [x] **Human-centered AI story (14 Dec).** Home links to SnaPT and describes its role. Ask Ari now introduces itself as a guide to Ari’s public portfolio and says what questions it can answer.
- [x] Ask Ari’s factual Agent-to-3DUI material already matches the existing public demo footage, role, and award. Home-facing portfolio discovery copy is updated.
- [ ] Keep project knowledge, starter questions, `llms.txt`, and MCP content synchronized when case-study facts change.

### 5. Fix deeper accessibility and measured performance

- [x] **Counter accessibility markup (14 Dec).** Populated counts are now exposed as one plain screen-reader text string; animated number groups are hidden from assistive technology. Displayed values are unchanged, including the accepted +300 total offset.
- [ ] Verify the populated counter with NVDA. The December audit scan did not reach the live counter.
- [x] **About accessible names (14 Dec).** Polaroid buttons reference their visible caption and note, and the rotating phrase is also its control’s accessible name.
- [x] **Project graphic contrast (F5, 14 Dec).** The ShopeePay `Faster` label now measures 5.79:1 against its background.
- [x] About interaction sound starts muted in the local production preview (14 Dec).
- [x] **Reframed media (14 Dec).** New 1.2 MB hero loop without captions (was 3.7 MB). At 390 px only the hero clip loads up front; inline clips load on scroll. Unused clips and photos removed.
- [x] **About portrait (14 Dec).** The pixel effect works with the loaded portrait, which requests high fetch priority. Local Lighthouse recorded one optimized portrait request (141,454 bytes). The live build also requests the 482,580-byte original. Live and preview LCP came from different hosts. Post-deployment LCP is still pending.
- [ ] Compare post-deployment LCP for About and Reframed to confirm whether image priority improves the result.
- [x] The local production response for project media returned a seven-day cache header (`max-age=604800`). Verify the deployed header after release.
- [x] Converted the two active Neue Regrade Regular OTFs to WOFF2 (14 Dec). Font names, units per em, and glyph sets match. Files dropped from 33,044 to 19,000 bytes and 35,036 to 20,688 bytes. Source OTFs remain available.
- [ ] Manual NVDA review of the populated visitor counter, Experiments bench, and Messages wall.
- [ ] Triage remaining Hallmark text-overlap and content-parity reports outside the verified Home project list.
- [ ] Field Core Web Vitals (PageSpeed or Search Console). The PSI quota was exhausted during the audit.
- [ ] **Historical live homepage blocking.** The 24 Nov live audit recorded a 6.1 s unattributed main-thread task and 6,870 ms mobile TBT. The current local production trace did not reproduce it. Check the published build and retain a trace if it recurs.

## P3 · Polish after the main visitor path

These changes can follow the accessibility, performance, and project-evidence work.

### 6. Refine secondary pages and site details

- [x] **Work tiers reviewed (14 Dec).** “More work” still fits the mix of recent and earlier projects.
- [ ] **Curate earlier XR work.** Add media to ShooT IT, VR Heatstroke, Niantic Spatial AR, and Pico VR Flight, or present them together where a short entry is enough.
- [x] **Writing (D7, 14 Dec).** Shortened the repeated demo recap and gave the Agent-to-3DUI case-study link its own line. The article’s distinct foldables and accessibility content remains.
- [ ] **About, Contact, CV, and Messages (D10).** The Work case-study footer now links to CV beside Contact. Remaining work covers About’s headline and object notes, discoverable inline interactions, and the Messages page.
- [x] **Ask Ari drawer (D9, 14 Dec).** Replaced the sparkle and generic greeting with a portfolio-specific opener, added guidance near the starters, moved reply status and errors beside the composer, and extended the compact header treatment while the drawer is open. Opening the drawer focuses the composer in the local production preview.
- [x] **Experiments (D8, 14 Dec).** SnaPT remains the first exhibit. Cards now have one clear project link with quieter metadata and reduced card chrome. The mobile production preview shows one visible SnaPT link.
- [ ] **Shared labels, tokens, and motion (D11).** Align caption and status styles across Writing, Work, and Experiments. Review shared color literals by role. Preserve the existing reduced-motion posters.
- [ ] **Messages moderation.** Review low-signal posts.
- [x] Work and Experiments detail pages now use concise registry-backed descriptions for HTML, social previews, and CreativeWork JSON-LD. The longer visible case-study summaries remain in place.
- [ ] **Optional response headers.** Framing protection is deployed. Review a broader CSP, site-wide `X-Content-Type-Options` and `Referrer-Policy`. Drawing responses already use `nosniff`.

## Waiting on evidence or scope

Start collecting inputs alongside P1. Bring cleared flagship visuals into the next case-study pass, then slot new entries by the strength of their evidence.

### 7. Collect project material

- [ ] **LIGHT Helmets internship visuals.** Gather assets cleared for publication for the hero and figures below.
- [ ] **LIGHT Helmets hero and figures (D6).** Lead with a cleared before-and-after head/helmet mesh showing the change from 141 penetrating points to zero. Add a seven-stage pipeline diagram and an ARCore scanner screenshot if available. Use a typographic hero if the project assets cannot be published.
- [ ] **Aura Desk media deferred (14 Dec, at Ari’s request).** Gather cleared material only when this case study returns to the active queue.
- [ ] **Thesis.** No expansion is approved for public copy. Reframed’s current case study states only that it is the thesis basis and names the advisors, following the 14 Dec handoff. Revisit thesis details only when Ari supplies the scope and facts.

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
