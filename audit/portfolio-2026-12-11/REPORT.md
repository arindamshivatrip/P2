# Portfolio audit · 11 December 2026

**12 findings fixed and deployed. One accepted exception.** The [deployed commit, 85ed17a](https://github.com/arindamshivatrip/P2/commit/85ed17a7ddea646dd6518824773fcdd86f11892d), passed the production build and all 22 tests. The [live portfolio](https://arindamtripathi.com/) served all 36 sitemap pages. No release blockers remain from this audit.

The original review of `984a3f1` scored 12/20 on the manual Impeccable rubric. That score describes the pre-fix site. The follow-up verified individual fixes without assigning a new score.

## Follow-up fixes · 11 December 2026

- **Agent-to-3DUI playback controls.** Moved Play and Pause to the top right of the cover on Home and the project page so the subtitle stays visible. Chromium checks passed at 320, 390, 768, 1024, and 1440 px, including touch and keyboard playback. Both pages passed a live check at 390 px.
- **Homepage preview logos.** At 1024 and 1440 px, a fresh desktop load requested neither logo. Hovering Aura Desk loaded Android XR and focusing the helmet project loaded LIGHT Helmets. Both logos remained visible at 390 px, including with JavaScript disabled. The live site passed the desktop interaction and mobile loading checks.

A clean production build passed lint, type checking, and all 22 tests. Both items are marked complete in the [website checklist](../../WEBSITE_TODO.md). [Follow-up commit](https://github.com/arindamshivatrip/P2/commit/510027541065d32c71a700121f5812a95d70b26c)

## Findings and verification

| ID | Priority | Status | Result |
|---|---|---|---|
| 1 | P1 | Fixed | [Work](https://arindamtripathi.com/work) serves all 18 project links in the initial HTML. With JavaScript enabled, XR and AI Systems each returned seven results. Refresh, Back and Forward preserved filter state. |
| 2 | P1 | Fixed | Project loops show posters and keyboard-accessible playback controls. Reduced-motion loads made no video requests on the tested pages. Manual play, pause and scrolling worked. |
| 3 | P1 | Fixed | Offscreen clips wait for viewport entry or explicit playback. Only the visible hero video loaded initially on the three detail pages measured below. |
| 4 | P1 | Fixed | Chat and guestbook routes bound the request stream and validate payloads. Missing chat parts and a null note now return 400 instead of 500. Oversized bodies return 413. Tests cover older turns, attachments and the total history limit. |
| 5 | P1 | Accepted | The owner chose to retain the visitor counter unchanged. See [the decision and its limits](#visitor-counter-decision). |
| 6 | P2 | Fixed | Corrected the description-list hierarchy on 14 Work and four Experiments pages. The repeat scan found no definition-list or dlitem failures. |
| 7 | P2 | Fixed | All nine “In Daybook” labels now use foreground text. Contrast increased from 3.73 to 14.95 against the light background. |
| 8 | P2 | Fixed | The first Tab exposes “Skip to main content” and Enter focuses main. ArrowRight scrolled the named Daybook and Trove diagram regions at 320 px. |
| 9 | P2 | Fixed | The footer, Ask Ari and both message composers link to [portfolio privacy](https://arindamtripathi.com/privacy). The [SnaPT policy](https://arindamtripathi.com/privacy-policy) remains separate. |
| 10 | P2 | Fixed | A failed guestbook read shows pinned notes and an unavailable message. Tests distinguish a failed read from a successful empty result. |
| 11 | P2 | Fixed | Drawing URLs bypass the old immutable cache. Responses use `private, no-store`. An isolated test got 200 before removal and 404 afterward at the same URL. Previously saved copies cannot be recalled. |
| 12 | P2 | Fixed | The live homepage returned `Content-Security-Policy: frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN`. Chromium blocked a cross-origin framing test locally. |
| 13 | P3 | Fixed | The SnaPT page has a specific title and canonical URL. All 36 generated canonicals match the [sitemap](https://arindamtripathi.com/sitemap.xml), which omits unreliable build-time dates. |

## Visitor counter decision

The owner explicitly retained the **+300** starting offset on 11 December. It applies to the cumulative display only. The online count has no offset. Treat the displayed total as a playful estimate, not a verified audience metric.

The implementation still accepts browser-supplied IDs and first-visit flags. Callers can inflate counts, and the Redis set of previously seen IDs has no automatic expiry. These properties were unchanged in the release. The separate question of how assistive technology announces the counter is tracked in the [website backlog](../../WEBSITE_TODO.md).

## Initial mobile transfer

| Page | Before | After | Reduction |
|---|---:|---:|---:|
| Reframed | 15.30 MiB | 5.52 MiB | 64% |
| SnaPT | 12.67 MiB | 2.37 MiB | 81% |
| Daybook | 4.44 MiB | 1.72 MiB | 61% |

Measurements used fresh Chromium contexts at 390 × 900 with default motion and no scrolling. They count encoded response bodies through 3.2 seconds after DOMContentLoaded on local production builds. They do not measure field Core Web Vitals or the entire page after scrolling.

## Regression evidence

- **Local build.** A clean export of the pushed commit passed compilation, lint, type checking and 22 tests. Chromium checked 36 sitemap pages, both networking cards and an intentional missing URL at 320, 390, 768, 1024 and 1440 px. Across 195 layouts, each had one H1, no page overflow and no failed loaded images. The missing route returned the expected 404. All observed internal destinations resolved.
- **Public site.** Vercel reported success. All 36 sitemap URLs, five CV PDFs, both cards, the vCard, two SnaPT posters, robots.txt and llms.txt returned 200. Mobile and desktop checks opened both guestbook composers and Ask Ari, verified their privacy links and exercised Work filters.
- **Accessibility.** Axe ran at 320 px across the 39 routes. One previously known contrast warning remains on the miniature “Faster” label in the ShopeePay artwork. This is tracked separately as F5 in the November backlog. The local scan intercepted API calls, so it did not evaluate the populated visitor counter.
- **Scope limits.** No paid AI responses, public guestbook submissions or live moderation actions were triggered. This pass did not cover real-device Safari or Firefox, a full screen-reader review or field performance. Automatic approval review blocked the original npm vulnerability scan because the registry request would disclose dependency metadata. Dependency status remains unverified.

[Original browser results](browser-results.json) · [Post-deployment regression results](regression-85ed17a.json) · [Work after fixes](screenshots/after-work.png) · [SnaPT after fixes](screenshots/after-snapt.png) · [Portfolio privacy](screenshots/p2-desktop.png)

In each browser results file, the three values for a viewport width are excess page width in pixels, H1 count and failed image URLs. The regression file also records response status and framing policy.
