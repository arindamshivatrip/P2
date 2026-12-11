# Hallmark audit of Arindam Tripathi’s portfolio

> **Historical audit.** F4 is resolved. The skip link takes keyboard focus to main. F5 remains in the website backlog. See the [11 December verification report](../../audit/portfolio-2026-12-11/REPORT.md) for current results.


November 26, 2026 · Read-only audit · Hallmark 2.0.0 (`04977e1`) · Portfolio `d813d95` plus existing worktree edits

**Follow-up.** F1 and F2 have been fixed locally and verified in Chrome. The [website to-do list](../../WEBSITE_TODO.md) tracks the remaining findings. [Focused browser verification](fix-browser-verification.json) · [Official Hallmark homepage rerun](hallmark-home-followup.txt)

The next follow-up fixed F6 and the narrow-label portion of D2. The Hallmark homepage rerun cleared gates 26a, 49a, and 49b. [Contrast and fit measurements](focus-label-browser-verification.json) · [Official Hallmark focus and label rerun](hallmark-focus-labels.txt)

The tablet wordmark portion of D2 is also fixed. The full name and all navigation controls fit at 768 px. Chrome measured the wordmark and navigation at 13 widths from 320 to 1440 px. The Hallmark rerun found no rendered overflow or navigation wrapping. [768 px screenshot](screenshots/tablet-wordmark-768-after.jpg) · [Browser measurements](tablet-wordmark-browser-verification.json) · [Official Hallmark tablet rerun](hallmark-tablet-wordmark.txt)

F3 is fixed locally. Escape returns focus to the menu toggle, and Tab follows the links in order. The priority checklist now puts first-visit failures and flagship project evidence ahead of secondary-page polish. [Keyboard checks](menu-hero-browser-verification.json) · [Official Hallmark menu and hero rerun](hallmark-menu-hero.txt) · [Priority checklist](../../WEBSITE_TODO.md)

## Executive summary

The portfolio already has a recognizable identity. Keep the warm paper, Neue Regrade headlines, orange serif accents, editorial Work index, and first-person writing. Reframed shows how well the system works when it leads with evidence from the actual project.

Fix mobile Ask Ari keyboard focus first. Then make project evaluation faster: give the homepage a direct route into the XR work and move the flagship case studies’ contribution, outcome, and strongest evidence closer to the top. Those changes can fit within the current visual system. A restyle or redesign would add little to that work.

The first screen introduces Arindam’s point of view. The next job is to make it easy for an XR hiring team to answer three questions: What did he build, what did he own, and what can I inspect? Contact and CV are already easy to find once a reviewer has those answers.

## Hallmark gate results

The official app-scope static run scanned 82 files and returned **196 FAIL, 4 REFLEX, and 7 WARN**. Exit code was `1`. The app-wide count is a Hallmark conformance result. It includes adoption requirements and design preferences as well as checks that can surface functional faults. [Static gate results](hallmark-static.json)

The official rendered run captured **35 screenshots across seven routes**. With the same 82-file source scan included, the combined counts were **308 FAIL, 12 REFLEX, and 13 WARN**. All seven routes returned HTTP 200. The browser tier added 101 focus reports, 10 primary-button or navigation label-wrap reports, three footer-link wrap reports, one text-overlap report, and five finish warnings for short final lines. Treat these as detector instances across routes and viewport sizes. The shared focus-ring contrast is directly corroborated in F6. The independent tablet capture also confirms that at least one CTA wraps. Layout reports need enough context to tell normal reflow from clipped or unreadable content. [Rendered gate results and command](hallmark-rendered.txt)

| Gate | Evidence and disposition |
| --- | --- |
| **48 · Color tokens** | 151 static flags. `logo-tile.module.css` accounts for 122 findings across gates. Shared site colors already have a token system. Tokenize recurring shared UI values first and preserve project-specific colors when they convey something about the work. |
| **20 · Hallmark stamp** | Five static flags. These stylesheets predate this audit. A stamp would satisfy the tool’s provenance convention and would have no visitor-facing effect. |
| **34 · Horizontal overflow** | Static failure for the missing `overflow-x: clip` convention. All 52 sampled route and viewport combinations fit within the document width. No corresponding page overflow reproduced. |
| **38 / 63 / 67 · Headline accent, punctuation, and tracked caps** | Keep the hero’s orange verbs as a restrained brand signature. Retain useful separators such as organization and status on desktop, with a consistent wrapping treatment on narrow layouts. The more significant density is in Experiments cards and case-study metadata, where small labels and repeated open arrows compete with the title. Gate 67 accounted for 16 static failures. |
| **44 · Homepage fold** | At 1280 × 800 the contact action ends at y=709, with the headline and description above it. At 1920 px the headline container is 1,472 px wide, with a 219 px left gutter. Project imagery starts below the 800 px fold. Earlier access to project evidence is a recruiter-journey recommendation. [1280 px capture](screenshots/home-1280.jpg) · [1920 px capture](screenshots/home-1920.jpg) |
| **26a / 27 / 62 · Focus, motion, and scripting** | The global focus ring measures 1.93:1 on cream, below Hallmark’s 3:1 floor. The homepage’s main content stays transparent with JavaScript disabled and default motion settings. Project cover loops respect reduced motion and have a playback control. Mobile chat also has a separate focus-management defect. |
| **54 / 58 / 69 / 84 · Judged copy and material** | The homepage and writing use specific language, with visible proof farther down the work pages. The homepage’s lower closing copy repeats the invitation to explore or contact. Agent-to-3DUI and Aura Desk put title art ahead of product evidence. Reframed’s installation photo is the stronger model. The article’s density suits long-form reading. |

Run from the repository root using the [official Hallmark audit and gate references](https://github.com/Nutlope/hallmark/tree/04977e1/skills/hallmark).

```powershell
node <hallmark-skill-dir>/scripts/sloplint.mjs src --scope app
```

## Functional and accessibility findings

| ID | Severity and effort | Finding and recommendation |
| --- | --- | --- |
| F1 | **High · Medium** | **Mobile Ask Ari allows focus into the covered page.** At 390 px the sheet opened and focused the composer. Tab advanced out of the sheet, then reached the wordmark, mobile menu, contact CTA, and project links while the sheet covered those elements. After Escape, focus remained on the underlying Reframed link in this sequence. Give the mobile sheet modal dialog semantics, keep keyboard focus in it, make the background inert, and restore focus to the opening control. Preserve the interactive page alongside the desktop drawer. [Mobile evidence](screenshots/ask-ari-390.jpg) · [Chat panel](../../src/components/arillm/chat-panel.tsx#L143) · [Overlay markup](../../src/components/arillm/chat-panel.tsx#L232) |
| F2 | **High · Small** | **The homepage’s main content is invisible without JavaScript.** With JavaScript disabled and default motion settings, Chrome found the headline in the DOM and measured opacity zero on its route wrapper. The shared template defines that initial state and depends on the client to animate it in. Make server-rendered content visible at rest and opt into animation after hydration. Verify other routes that share the template. [No-script capture](screenshots/home-no-js-1920.jpg) · [Route template](../../src/app/template.tsx#L15) · [Measured styles](focused-results.json) |
| F3 | **Medium · Small** | **Mobile navigation needs a complete keyboard close path.** The open menu has a visible toggle, navigable links, and a backdrop button. The header implementation closes on link selection, backdrop click, route changes, and desktop resize. It has no Escape handler and the backdrop is in the tab order before the menu links. Use the toggle as the primary dismiss control, support Escape, and return focus to it on dismissal. Keep the menu’s reading order aligned with its visual order. [Mobile menu](screenshots/mobile-menu-390.jpg) · [Header toggle and menu](../../src/components/layout/site-header.tsx#L107) |
| F4 | **Medium · Small** | **Keyboard users traverse the full header before reaching content.** The shared shell has a main landmark and visible focus styling. It has no visible-on-focus bypass control for repeated navigation. Add a skip link targeting the main landmark and verify focus after activation. [Shared shell](../../src/components/layout/site-chrome.tsx#L26) · [Focus styling](../../src/app/globals.css#L69) |
| F5 | **Low · Small** | **A small project graphic uses a 2.85:1 label.** The `Faster` overlay is white on `#ff6a3d` at 8–12 px. Hallmark reports it below contrast. If the image’s comparative result is meaningful, improve text contrast and express the result in the existing labelled figure or caption. A decorative frame can be hidden from assistive technology when adjacent content carries its meaning. [Overlay CSS](../../src/components/ui/logo-tile.module.css#L1441) · [Labeled figure](../../src/components/ui/logo-tile.tsx#L518) |
| F6 | **Medium · Small** | **The shared focus ring has weak contrast on cream.** The 2 px outline uses the brand orange, which measures 1.93:1 against the default light background from the CSS tokens. Use a dedicated focus token that clears 3:1 against the surrounding light and dark surfaces. The existing deeper orange reaches 3.74:1 on cream and is a starting point for the light palette. [Palette](../../src/app/globals.css#L5) · [Focus outline](../../src/app/globals.css#L69) |

## Page-by-page design findings

| ID | Page and evidence | Severity and effort | Recommendation |
| --- | --- | --- | --- |
| D1 | **Home and Selected Work.** [Desktop hero](screenshots/home-1440.jpg) · [Work preview](screenshots/home-selected-work-1440.jpg) · [Mobile](screenshots/home-390.jpg) · [Home components](../../src/app/page.tsx#L26) | **Medium · Small** | Keep the headline and orange rule. Add a quiet direct path from the hero to the first case study or Selected Work. The contact action can stay visible. Use the strongest real project evidence at that destination. Preserve the desktop split preview and the mobile media-first layout. |
| D2 | **Navigation and footer.** [768 px header](screenshots/home-768.jpg) · [Footer](screenshots/writing-1440.jpg) · [Header layout](../../src/components/layout/site-header.tsx#L75) · [Footer links](../../src/components/layout/site-footer.tsx#L8) | **Low · Small** | At 768 px all main links fit, while the name truncates and the hero CTA wraps. Extend the compact header treatment through that tight tablet range or switch to the existing menu slightly later. Keep availability, CV, contact, and the footer’s distinctive counter visible. |
| D3 | **Work index.** [Desktop](screenshots/work-1440.jpg) · [Mobile](screenshots/work-390.jpg) · [Index rows](../../src/components/work/work-index.tsx#L93) · [Filter controls](../../src/components/work/work-filters.tsx#L22) | **Medium · Medium** | Keep the editorial rows, filter states, and announced result count. For the first two or three projects, surface a short role or outcome and make useful preview information available on focus and touch as well as hover. The rest of the index can remain text-led so it scans rapidly. |
| D4 | **Agent-to-3DUI.** [Desktop](screenshots/agent-1440.jpg) · [Mobile](screenshots/agent-390.jpg) · [Project media and overview](../../src/data/agent-to-3dui.ts#L45) | **Medium · Medium** | Promote the existing test footage or a labeled product still alongside a compact contribution and award line. The title card communicates the concept, while the demo makes interaction quality and engineering ownership inspectable. Keep the existing decision-level narrative and section navigation. |
| D5 | **Reframed.** [Desktop](screenshots/reframed-1440.jpg) · [Mobile](screenshots/reframed-390.jpg) · [Project evidence](../../src/data/projects.ts#L287) | **Low · Small** | Keep the exhibition photo, Quest 3 reference, solo role, and figure caption. Bring one existing implementation decision closer to the visual evidence so a reviewer can connect what the visitor sees to what Arindam built. |
| D6 | **Aura Desk and Helmet Scan-to-Fitment Pipeline.** [Aura Desk](screenshots/aura-1440.jpg) · [Helmet pipeline](screenshots/helmet-1440.jpg) · [Aura Desk data](../../src/data/projects.ts#L435) · [Helmet data](../../src/data/projects.ts#L500) | **Medium · Medium** | Where media can be shared, add an anonymized capture, input-to-output diagram, or technical detail beside the cover. Lead with device constraints for Aura Desk and with the relationship between scans and fitment output for LIGHT Helmets. Keep any existing disclosure boundaries. |
| D7 | **Writing index and article.** [Index](screenshots/writing-1440.jpg) · [Article at 390 px](screenshots/article-390.jpg) · [Index](../../src/app/writing/page.tsx#L26) · [Article typography](../../src/app/writing/%5Bslug%5D/page.tsx#L63) | **Low · Small** | Preserve the plain index, date, readable measure, and internal heading rhythm. Keep the article’s link into the XR work easy to spot in prose. The single-entry index has room to grow without an archive UI appearing prematurely. |
| D8 | **Experiments.** [Desktop](screenshots/experiments-1440.jpg) · [Mobile](screenshots/experiments-390.jpg) · [Experiment index](../../src/app/experiments/page.tsx) | **Medium · Medium** | Keep the looser lab identity and honest status names. Reduce repeated status stamps, all-caps metadata, shadows, and `Open →` labels where the card title already provides the destination. Use SnaPT or another real exhibit to set the page’s rhythm, then keep the remaining entries concise. |
| D9 | **Ask Ari.** [Desktop drawer](screenshots/ask-ari-1440.jpg) · [Mobile sheet](screenshots/ask-ari-390.jpg) · [Chat starter and result UI](../../src/components/arillm/chat-panel.tsx#L299) | **Low · Small** | Keep the curated starter questions and the desktop drawer’s relationship to the open project. The small-print identity explanation is easy to miss. Set expectations in one line near the starters and keep the composer status and error messages close to the action. Fix F1 before visual changes. |
| D10 | **About, Contact, CV, and Messages.** [About](screenshots/about-1440.jpg) · [Contact](screenshots/contact-1440.jpg) · [CV](screenshots/cv-1440.jpg) · [Messages](screenshots/messages-1440.jpg) | **Low · Small** | The real portrait and first-person interactions make About feel authored. The Contact screen already surfaces direct email and CV. Keep Messages as a personal layer while maintaining a clear Work → case study → CV or email path. |
| D11 | **Shared labels, tokens, and motion.** [Tokens and focus rules](../../src/app/globals.css#L5) · [Tailwind map](../../tailwind.config.ts#L7) · [Cover playback control](../../src/components/projects/project-cover-loop.tsx#L10) | **Low · Medium** | Keep the palette and type system. Use one shared caption and status hierarchy across Writing, Work, and Experiments. Audit recurring literal colors by role before moving them into tokens. Keep motion that reveals behavior or communicates state, with the static poster available in reduced motion. |

## Mobile homepage first paint

The production baseline rendered the header while the hero was transparent. Chrome at 4× CPU showed the route wrapper at zero opacity, all three headline lines below their clipping masks, and the intro and CTA hidden while the external scripts were held. The final build shows the headline, intro, CTA, and Selected Work label at 390 and 767 px under the same test. The 1440 px capture retained the desktop entrance. [390 px before](screenshots/home-first-paint-before-390.jpg) · [390 px after](screenshots/home-first-paint-after-390.jpg) · [Before measurements](home-first-paint-browser-before.json) · [After measurements](home-first-paint-browser-after.json)

Lighthouse’s baseline selected the first project's autoplaying video as the largest contentful paint. Agent-to-3DUI and the offscreen Reframed preview transferred about 4.25 MB of video at startup. An intermediate build exposed the hero and initial poster earlier, while Lighthouse still waited for the first video. The final build leaves the poster in place and starts mobile playback when 90% of the preview enters the viewport. Both videos played muted after scrolling in Chrome. The initial viewport and reduced-motion runs used the posters. [Playback verification](home-first-paint-video-verification.json)

The fixes change when content appears and when video bytes are requested. The hero copy, typography, page layout, poster artwork, and desktop entrance are preserved. The earlier 6.1 s task came from a separate audit of the published site. The comparable local baseline recorded 17 ms of total blocking time, so the published-site follow-up remains in the tracker. [Prior live audit](../../Claude%20outputs/portfolio-audit-2026-11-24/REPORT.md) · [Website tracker](../../WEBSITE_TODO.md)

Lighthouse 13.6 ran against matching local production builds at 390 × 844 with simulated mobile networking and 4× CPU slowdown. The largest paint changed from the autoplay video to its poster. Neither preview MP4 was requested during the final initial Lighthouse load.

| Lab metric | Before | After |
| --- | ---: | ---: |
| Performance score | 89 | 92 |
| First contentful paint | 0.9 s | 0.9 s |
| Largest contentful paint | 3.7 s | 3.4 s |
| Total blocking time (rounded) | 20 ms | 10 ms |
| LCP element render delay (trace) | 322.8 ms | 82.6 ms |

## Landing page typography follow-up

**Keep the burnt-orange “design” and “build.”** The two matching verbs give equal weight to the two kinds of work the portfolio promises. The surrounding upright Neue Regrade keeps the three-line heading readable, and the serif accent echoes the thin orange rule underneath it. At 390 px the words still sit together on the middle line and have the same emphasis as at desktop size. [390 px capture](screenshots/hero-review-390.jpg) · [1440 px capture](screenshots/hero-review-1440.jpg) · [Hero source](../../src/components/home/home-hero-section.tsx#L18)

Hallmark’s mixed-heading and accent-word rules, 38i and 38iii, describe why this can look familiar. Combining a color change, family change, and italic on isolated words makes an easy template effect. Here the emphasis lands on a meaningful pair of verbs, and the project’s design direction explicitly calls for them. Gate 65 also describes a familiar cream, serif, and clay palette. The homepage uses cream and burnt orange, with an upright sans-serif dominant across the headline. The official run emitted no 38 or 65 findings. These rules informed the visual judgment as well as the automated check. [Hallmark run](hallmark-menu-hero.txt) · [Hallmark gate definitions](https://github.com/Nutlope/hallmark/blob/04977e1/skills/hallmark/references/gates.md) · [Portfolio creative direction](../../CREATIVE_DIRECTION.md)

The dark orange measures **3.74:1** against the cream background. Both words are large display text, measuring about **42 px on mobile** and **124 px on desktop** in the captures. Chrome styled them italic with synthesis enabled, and the portfolio loads only the upright Instrument Serif face. When revisiting type delivery, compare the actual italic face and measure its font cost and first paint. Keep this three-part emphasis concentrated on meaningful words. About’s “matter” and Contact’s “thoughtful” already repeat the same treatment, so extending it to more headings would weaken the homepage’s signature. [Browser style measurements](menu-hero-browser-verification.json) · [Font configuration](../../src/app/fonts.ts#L1) · [Color tokens](../../src/app/globals.css#L5)

The first screen establishes a clear personal voice. The portfolio could communicate its XR specialty faster by putting a direct path to the flagship work beside the contact action and making the preview show an interaction in use. That adds more specific evidence to the landing page while retaining the type treatment. [Prioritized homepage tasks](../../WEBSITE_TODO.md#2-make-the-strongest-work-easy-to-evaluate)

## Browser verification

### Routes and links

Chrome rendered 13 route instances at 1440, 768, 390, and 320 CSS px, for **52 successful page loads**. All **34 sampled same-origin paths and assets** linked from those views returned HTTP 200. The crawl covers all Work entries and the Experiment detail links exposed by the sample. The live homepage was checked separately against its published text. In-page anchors and write flows were outside the HTTP status check. [Browser results](browser-results.json) · [Published homepage](https://arindamtripathi.com/)

All six fragment links collected from the Agent-to-3DUI desktop section index match section IDs in source. This checks destination wiring. It leaves sticky-header clearance and scroll positioning for an interaction check. [Section index](../../src/components/projects/project-detail-shell.tsx#L74) · [Section IDs](../../src/data/agent-to-3dui.ts#L55)

The four external web destinations collected from the sampled pages were also checked. The Android Developers article, Apple release, and GitHub profile resolved. LinkedIn rate-limited the check with HTTP 429, so the public profile remained unverified. [Android Developers](https://developer.android.com/blog/posts/build-it-your-way-a-next-era-of-android-development) · [Apple Newsroom](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/) · [GitHub profile](https://github.com/arindamshivatrip) · [LinkedIn profile](https://www.linkedin.com/in/arindamtrip/)

### Responsive layouts and motion

No page-level horizontal overflow or failed loaded image appeared in the 52 sampled views. Screenshots used emulated Chrome viewports, mostly with reduced motion enabled to make comparisons stable. The 1280 px home capture used the default motion preference. The dark circular Next.js control, and the issue indicator visible on the local About capture, belong to the development environment. Physical-device touch behavior, browser zoom, and alternate browser engines were outside this pass.

### Keyboard and interaction

The mobile menu and both Ask Ari presentations opened. Browser-dispatched Tab and Escape reproduced F1. Clicking the XR Work filter set `aria-pressed=true` and updated the URL to `?focus=xr`. Loading that URL directly selected the same filter. The result count has a polite live region in source. Chat’s provider reply, guestbook submission, and external email delivery were outside this read-only pass. The writing archive is explicitly labelled and appears conditionally, with its heading rendered via a component. [Focused browser checks](focused-results.json) · [Writing archive](../../src/app/writing/page.tsx#L46)

## Prioritized implementation backlog

1. **Keyboard and resilience** · F1–F4 and F6. Verify that a keyboard user can see focus, open and close the mobile chat and menu, reach main content directly, and read the site when JavaScript fails.
2. **Fast recruiter path** · D1 and D3–D6. Put one direct route to flagship work in the first screen. Make each flagship’s role, constraint, and evidence discoverable in one skim. Use the existing media first.
3. **Tablet and design system** · D2, D8, D9, D11, and F5. Address the constrained header, reduce repeated labels, and fix meaningful contrast and token drift. Preserve color and type choices that already identify the site.
4. **Editorial finishing** · D7 and D10. Verify cross-links among the article, project, About, CV, and Contact while retaining their distinct page roles.

The strongest direction is to give each project an inspectable artifact: a spatial capture, observed interaction, or engineering diagram with a concise caption about the decision it demonstrates. Reframed already models this. The existing editorial system gives that material room to carry the site’s identity.
