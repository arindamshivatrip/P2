# Thumbnail motion scenes: brief

Three animated thumbnails for work projects that currently show plain gradient
tiles: **Smartphone Use & Wellbeing**, **ShooT IT**, and **Revamping ShopeePay**.
Build them as new motion variants of the existing `LogoTile` system, in the
same style as the Aura Desk, LIGHT and L'Oréal tiles.

---

## 1. How the system works (read first)

- **Component:** `src/components/ui/logo-tile.tsx`. Each scene is a function
  (`AuraDeskScene`, `ScanScene`, `DashboardScene` …) picked by `logo.motion`
  in `LogoTile`. Add three new scenes plus matching branches.
- **Styles:** `src/components/ui/logo-tile.module.css`. All keyframes live
  here. The tile root has `container-type: size`, so size everything in `cqw`
  / `cqh` units and the scene scales to every frame below.
- **Type:** `ProjectLogoTile.motion` in `src/types/project.ts`. Add
  `"diary-clusters" | "laser-tag" | "ab-race"` and update the comment above it.
- **Data:** set `logoTile` on each project in `src/data/projects.ts`
  (`motion`, `alt`, `wordmark`, `background`). The `background` string is the
  tile's base gradient.
- **Where tiles render:** the tile shows wherever a project has no real
  video/cover: the /work hover preview, the homepage Selected Work panel (only
  if the project has `homeOrder`), and the project detail page hero.
- **ShooT IT cleanup:** its `video` field points at `/videos/shoot-it/demo.mp4`,
  which doesn't exist. Remove that field so the data stays honest. The
  footage is intentionally not being used.

## 2. Output frames ("aspect ratios")

These are live CSS/SVG scenes, not video files, so there is nothing to
export. The same scene must look right in every container it appears in:

| Where | Size | Ratio |
|---|---|---|
| /work hover preview (desktop) | 384 × 288 px | 4:3 |
| Homepage preview panel (desktop, if on home) | ~470 × 352 px | 4:3 |
| Homepage preview (mobile, if on home) | full width | 16:10 |
| Detail page hero, desktop (no video) | 736 × 460 px | ~1.6:1 |
| Detail page hero, mobile (no video) | ~343 × 280 px | ~1.22:1 |

**Design rule:** compose for the range **1.2:1 → 1.78:1**. Keep the title and
the story's key action inside a centred safe area (about 80% of width and 75%
of height). Decorative/ambient elements can bleed off the edges. The title must
stay legible at 384 × 288.

## 3. Shared rules

- **Name on every tile.** Title in the display font (`var(--font-display)`,
  Neue Regrade), plus one small uppercase label in the body font
  (`var(--font-body)`, Epoch) with wide letter-spacing.
  - Epoch has **no "·" or "×" glyph**. Use "/" and "x" in labels.
- **Gradients and colour:** each tile has its own palette (below) so the /work
  list doesn't repeat itself. They must also stay distinct from the existing
  tiles: Aura Desk is dark navy aurora, LIGHT is white with an orange laser,
  L'Oréal is cream pastel.
- **Motion budget ("effective, not overwhelming"):**
  - One primary story beat at a time. Never two things competing.
  - Ambient/background motion is slow (cycles ≥ 15s) and small (≤ 3cqw drift).
  - Loop length 8–10s, with a calm hold (≥ 20% of the loop) on the finished
    composition before resetting.
  - No strobing. At most one flash per loop (WCAG 2.3.1: never more than 3
    flashes per second).
  - Use eased motion (cubic-bezier), never linear except for rotation.
- **Reduced motion:** add every new animated class to the
  `@media (prefers-reduced-motion: reduce)` block with `animation: none !important`.
  The **base (un-animated) styles must be the finished frame**: title, final
  state and result all visible. The site's global reduced-motion rule otherwise
  ends animations on their last keyframe, which is often the faded-out reset.
- **Accessibility:** decorative parts `aria-hidden`. The scene root (or title)
  carries `role="img"` with an `aria-label` that matches the project title.
- **No invented facts.** Only use numbers and labels from the project data or
  confirmed by Ari. Where something isn't known, keep it unlabelled (noted below).
- **No third-party branding:** no Shopee/ShopeePay logo or brand assets, no
  Unity/Vuforia logos.

---

## 4. Smartphone Use & Mental Wellbeing — `motion: "diary-clusters"`

**What the project is:** mixed-methods UX research: diary studies with 9
participants plus contextual interviews with 5, synthesized via affinity
mapping into regulation profiles and design requirements for digital wellbeing.
It is qualitative, so **no correlation charts or result numbers**.

**Story (one line):** everyday phone moments → diary entries → clusters → profiles.

**Palette:** dusk gradient, calm and slightly warm.
- Background: `linear-gradient(160deg, #2a2452 0%, #5b3f72 45%, #d98a7e 100%)`
  with a soft radial glow lower-right (`rgba(255, 196, 160, 0.25)`).
- Moment colours: stress = coral `#ff8f7a`, boredom = lavender `#b9a8ff`,
  calm = sage `#9fd8b8`. Notes are warm cream `#fff6ea` at ~0.9 opacity.
- Text: cream `#f5f4ed`.

**Layout:** title top-left (two lines: "Smartphone Use" / "& Wellbeing"), label
under it: `DIARY STUDY / 9 PARTICIPANTS`. The scene sits centre-right.

**Beats (10s loop):**
1. **0–20%: the day.** A thin day-arc line draws across the upper middle (a
   small sun at the left end, a crescent moon at the right). Along it, 6–7
   tiny phone glyphs light up one after another, each emitting a small coloured
   dot (coral / lavender / sage), meaning "a moment logged".
2. **20–50%: entries.** Each dot drops and softly becomes a small cream diary
   card (rounded rectangle, 2–3 faint text lines, coloured edge stripe matching
   its moment).
3. **50–75%: affinity mapping.** The cards drift (eased, gently staggered) into
   **three loose clusters**. A soft coloured halo fades in behind each cluster.
4. **75–92%: profiles.** Each cluster gets a small pill underneath. **Leave the
   pills unlabelled** (or use the real regulation-profile names if Ari
   provides them; don't invent names). Hold.
5. **92–100%:** everything fades out except the title, then the loop restarts.

**Ambient:** the background glow breathes very slowly (20s). Nothing else moves
during the hold.

**Reduced-motion frame:** arc drawn, the three clusters formed with halos and
pills, title visible.

---

## 5. ShooT IT — `motion: "laser-tag"`

**What the project is:** a real-time AR laser tag system: physical hardware
plus Unity gameplay, MQTT event sync between devices (~50ms latency), and
haptic feedback through phone vibration. Ari was Project Lead / XR Developer.

**Story (one line):** aim → lock → fire → event syncs in ~50ms → hit + haptic buzz.

**Palette:** night arena with neon accents.
- Background: `linear-gradient(170deg, #06141a 0%, #0b2a2e 55%, #12383a 100%)`,
  plus a faint perspective grid floor (thin teal lines `rgba(80, 255, 220, 0.12)`)
  converging to a horizon, which reads as "AR".
- Accents: neon lime `#c6ff3d` (reticle, beam), hot pink `#ff3d7f` (hit
  marker), cyan `#3de0ff` (MQTT packet and haptic rings).
- Text: `#eafff9`.

**Layout:** the name `ShooT IT` (keep that exact capitalization) large in the
lower-left. Label beneath: `AR LASER TAG / UNITY + MQTT`. The action happens in
the upper and centre area.

**Beats (8s loop):**
1. **0–15%: search.** A circular reticle drifts slowly across the arena (eased
   path).
2. **15–30%: lock.** It settles on a target (an abstract opponent marker: a
   ring with a small diamond, not a human figure). Corner brackets snap inward
   around it with a slight overshoot.
3. **30–38%: fire.** A thin lime beam streaks from the bottom-centre to the
   target (one quick stroke-draw).
4. **38–50%: sync.** A small cyan packet dot travels along a dashed arc between
   two tiny device icons at the left and right edges. A small label rides along:
   `~50MS` (this figure is in the project data).
5. **50–58%: hit.** A pink hit-marker X pops on the target with **one** brief
   glow pulse (the only flash in the loop). A slim health bar near the target
   drops from 100% to about 75%.
6. **58–75%: haptics.** Three concentric cyan rings ripple outward from a small
   phone/controller icon at the bottom-centre: the vibration.
7. **75–100%:** hold briefly, then the reticle fades out and the loop resets.

**Ambient:** the grid floor scrolls toward the viewer very slowly (≥ 15s cycle).

**Reduced-motion frame:** reticle locked with brackets, hit marker shown,
health bar at 75%, one static ring, title visible.

---

## 6. Revamping ShopeePay — `motion: "ab-race"`

**What the project is:** a controlled quantitative usability experiment (a
2 x 3 within-subject factorial: 2 layouts x 3 navigation methods) measuring
completion time and errors, analysed with repeated-measures ANOVA. The
recommendation was a persistent navigation bar, and the revised layout was
faster. **No actual times are on the site, so timers are unitless.**

**Story (one line):** same payment task, two layouts, run side by side, and the
revised layout with the persistent nav bar finishes first.

**Palette:** warm, light and crisp (warm without copying Shopee branding).
- Background: `linear-gradient(150deg, #fff7f0 0%, #ffe3cf 55%, #ffc9a8 100%)`
  with a faint white radial highlight behind the phones.
- Phones: white bodies, slate outlines `#3b4250`, wireframe blocks in
  `rgba(59, 66, 80, 0.15)`.
- Accents: deep orange `#ff6a3d` (winner, progress), slate for the original.
  Success check in `#2fb37a`.
- Text: ink `#1f1f1f`.

**Layout:** title top-centre, `Revamping ShopeePay`, with the label
`2 LAYOUTS X 3 NAV METHODS`. Below it, two phone outlines side by side, with
small captions under each: `ORIGINAL` and `REVISED`. The revised phone shows
a **persistent bottom nav bar** (subtly highlighted in orange). Under each
phone, a slim progress bar stands in for the timer.

**Beats (9s loop):**
1. **0–12%: set up.** Both phones fade and slide up into place, showing
   matching payment-screen wireframes.
2. **12–60%: the run.** A small cursor dot taps through the same 3-step task on
   **both phones at once** (tap = a small ripple). On REVISED, each step goes
   via the bottom nav bar, so it moves quickly. On ORIGINAL, the cursor travels
   further, up to a top menu and back, so it lags. Both progress bars fill as
   steps complete; REVISED stays visibly ahead.
3. **60–70%: result.** REVISED completes first: its bar turns solid orange and
   a green check pops beside it, with a small pill `FASTER`. ORIGINAL finishes
   a beat later in neutral slate.
4. **70–100%:** hold the result, then fade both screens back to their start
   state for the loop.

**Optional ambient (keep very faint, or skip):** a 2 x 3 grid of tiny squares
in the background corner lights up one cell at a time over 15s, nodding to
the six experimental conditions. Drop it if it competes with the race.

**Reduced-motion frame:** both phones visible, REVISED with the nav bar
highlighted, its bar full in orange with the check and `FASTER` pill, ORIGINAL
bar partly filled, title visible.

---

## 7. Definition of done

- [ ] Three new scenes and CSS, the type updated, and `logoTile` set on all three
      projects (ShooT IT's dead `video` field removed).
- [ ] Checked in the browser at **384 × 288** (the /work hover), **736 × 460**
      (desktop detail hero), and a **375px-wide phone** (mobile detail hero).
      Title legible, story readable, nothing important clipped.
- [ ] Checked key moments by freezing animations
      (`document.getAnimations().forEach(a => { a.pause(); a.currentTime = t })`).
- [ ] Reduced motion shows the finished frame for all three.
- [ ] `npm run typecheck` and `npx next lint --dir src` pass.
- [ ] Don't commit until Ari has seen and approved them.

## 8. Open question for Ari

- **Wellbeing:** what were the regulation profile names? With them, the three
  cluster pills get real labels. Without them, the pills stay blank.
