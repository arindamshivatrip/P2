"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { ProjectSand } from "./project-sand";
import styles from "./project-portal.module.css";

type PortalProject = {
  id: string;
  slug: string;
  title: string;
  href: string;
  src?: string;
};

const previewSlugs = [
  "reframed-passthrough-ar",
  "two-ways-of-seeing",
  "piano-pal",
  "social-sprints",
  "agent-to-3dui",
  "daybook"
];

const flightDuration = 920;
const flightEase = "cubic-bezier(.34,.22,.22,1)";

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

export function ProjectPortal({ projects }: { projects: PortalProject[] }) {
  const reducedMotion = usePrefersReducedMotion() === true;
  const [projectOrder, setProjectOrder] = useState<PortalProject[]>(projects);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLUListElement>(null);
  const openingRef = useRef<HTMLSpanElement>(null);
  const collageRef = useRef<HTMLSpanElement>(null);
  const flightCollageRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const flightRef = useRef<Animation[]>([]);
  const unlockScrollRef = useRef<(() => void) | undefined>(undefined);
  const portalPosters = previewSlugs.flatMap((slug) => projects.find((project) => project.slug === slug)?.src ?? []);

  useEffect(() => () => {
    flightRef.current.forEach((animation) => animation.cancel());
    unlockScrollRef.current?.();
  }, []);

  function animateFlight(entering: boolean) {
    const dialog = dialogRef.current;
    const opening = openingRef.current;
    const stage = stageRef.current;
    const veil = veilRef.current;
    const portrait = portraitRef.current;
    const rim = rimRef.current;
    const world = worldRef.current;
    const controls = closeRef.current?.parentElement;
    if (!dialog || !opening || !stage || !veil || !portrait || !rim || !world || !controls) return;

    // Reverse the active shot from its current frame if Escape interrupts it.
    if (flightRef.current.length) {
      dialog.dataset.travel = "out";
      flightRef.current.forEach((animation) => animation.updatePlaybackRate(-1.45));
      return;
    }

    const rect = opening.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const stageRect = stage.getBoundingClientRect();
    const worldRect = world.getBoundingClientRect();
    const radiusX = rect.width / 2;
    const radiusY = rect.height / 2;
    const fullScale = 1.04 * Math.hypot(
      Math.max(x - stageRect.left, stageRect.right - x) / radiusX,
      Math.max(y - stageRect.top, stageRect.bottom - y) / radiusY
    );
    const aperture = (scale: number) => `ellipse(${radiusX * scale}px ${radiusY * scale}px at ${x - stageRect.left}px ${y - stageRect.top}px)`;
    const anchor = { left: `${rect.left - stageRect.left}px`, top: `${rect.top - stageRect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` };
    Object.assign(portrait.style, anchor);
    Object.assign(rim.style, anchor);
    if (collageRef.current && flightCollageRef.current) {
      flightCollageRef.current.style.transform = getComputedStyle(collageRef.current).transform;
    }
    dialog.dataset.travel = entering ? "in" : "out";

    const animate = (element: Element, frames: Keyframe[], easing = flightEase) =>
      element.animate(frames, { duration: flightDuration, easing, fill: "both" });
    const origin = `${x - worldRect.left}px ${y - worldRect.top}px`;
    const reveal = animate(stage, [{ clipPath: aperture(1) }, { clipPath: aperture(fullScale) }]);
    const animations = [
      reveal,
      animate(rim, [{ transform: "scale(1)" }, { transform: `scale(${fullScale})` }]),
      animate(rim, [{ opacity: .75 }, { opacity: .46, offset: .22 }, { opacity: 0, offset: .56 }, { opacity: 0 }]),
      animate(veil, [{ opacity: 0 }, { opacity: .27, offset: .42 }, { opacity: 0 }]),
      animate(portrait, [
        { transform: "scale(1)", opacity: 1 },
        { opacity: 1, offset: .14 },
        { opacity: 0, offset: .65 },
        { transform: `scale(${fullScale})`, opacity: 0 }
      ]),
      animate(world, [
        { transform: "scale(.66) rotate(-4deg)", transformOrigin: origin },
        { transform: "scale(1) rotate(0deg)", transformOrigin: origin }
      ]),
      animate(controls, [
        { opacity: 0, transform: "translateY(-10px)" },
        { opacity: 0, transform: "translateY(-10px)", offset: .55 },
        { opacity: 1, transform: "translateY(0)" }
      ])
    ];
    flightRef.current = animations;
    const start = document.timeline.currentTime;
    animations.forEach((animation) => {
      if (entering) animation.startTime = start;
      else {
        animation.currentTime = flightDuration;
        animation.playbackRate = -1.45;
      }
    });
    reveal.onfinish = () => {
      if (flightRef.current[0] !== reveal) return;
      if (dialog.dataset.travel === "out") dialog.close();
      delete dialog.dataset.travel;
      flightRef.current = [];
      animations.forEach((animation) => animation.cancel());
    };
  }

  function openGallery() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    if (surfaceRef.current) surfaceRef.current.scrollTop = 0;
    closeRef.current?.focus({ preventScroll: true });
    if (!reducedMotion) animateFlight(true);

    // Preserve the opening's viewport coordinates while locking page scroll.
    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingInlineEnd;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbar > 0) body.style.paddingInlineEnd = `calc(${getComputedStyle(body).paddingInlineEnd} + ${scrollbar}px)`;
    body.style.overflow = "hidden";
    unlockScrollRef.current = () => {
      body.style.overflow = previousOverflow;
      body.style.paddingInlineEnd = previousPadding;
    };
  }

  function closeGallery() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.dataset.travel === "out") return;
    if (reducedMotion) {
      dialog.close();
      return;
    }
    animateFlight(false);
  }

  function moveThroughField(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType === "touch" || !fieldRef.current) return;
    fieldRef.current.style.setProperty("--field-x", `${event.clientX}px`);
    fieldRef.current.style.setProperty("--field-y", `${event.clientY}px`);
  }

  function shuffleProjects() {
    const shuffled = [...projectOrder];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
    }
    setProjectOrder(shuffled);
    if (!reducedMotion) {
      wallRef.current?.animate(
        [{ opacity: .35, transform: "translateY(18px) scale(.96)" }, { opacity: 1, transform: "none" }],
        { duration: 460, easing: "cubic-bezier(.13,.7,.16,1)" }
      );
    }
  }

  function restorePage() {
    if (dialogRef.current) delete dialogRef.current.dataset.travel;
    flightRef.current.forEach((animation) => animation.cancel());
    flightRef.current = [];
    unlockScrollRef.current?.();
    unlockScrollRef.current = undefined;
    buttonRef.current?.focus({ preventScroll: true });
  }

  const previewImages = portalPosters.map((src) => (
    // The matching crops in the zero and its moving copy use the same source.
    // eslint-disable-next-line @next/next/no-img-element
    <img key={src} src={src} alt="" decoding="async" />
  ));

  return (
    <section className={styles.page}>
      <div className={styles.number}>
        <span aria-hidden="true" className={styles.four}>4</span>
        <button
          ref={buttonRef}
          className={styles.zero}
          type="button"
          aria-haspopup="dialog"
          aria-controls="project-gallery"
          onClick={openGallery}
        >
          <span ref={openingRef} className={styles.opening}>
            <span ref={collageRef} className={styles.collage} aria-hidden="true">
              {previewImages}
            </span>
          </span>
          <span className={styles.enter}>Explore projects <Arrow /></span>
        </button>
        <span aria-hidden="true" className={styles.four}>4</span>
      </div>

      <div className={styles.copy}>
        <h1><span className="sr-only">404. </span>This page doesn’t exist.</h1>
        <p>There are plenty of other projects to look at.</p>
        <Link href="/" className={styles.home}>Back home</Link>
        <noscript><Link href="/work" className={styles.home}>Browse work</Link></noscript>
      </div>

      <dialog ref={dialogRef} id="project-gallery" className={styles.dialog} aria-labelledby="project-gallery-title" onClose={restorePage} onCancel={(event) => {
        event.preventDefault();
        closeGallery();
      }}>
        <div ref={veilRef} className={styles.veil} aria-hidden="true" />
        <div ref={stageRef} className={styles.stage}>
          <div ref={surfaceRef} className={styles.surface} onPointerMove={moveThroughField}>
            <div className={styles.fieldAnchor} aria-hidden="true"><div ref={fieldRef} className={styles.field} /></div>
            <nav className={styles.galleryBar} aria-label="Project gallery controls">
              <button className={styles.shuffle} type="button" onClick={shuffleProjects}>
                Shuffle
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 6h3c4 0 6 12 10 12h3m-3-3 3 3-3 3M4 18h3c4 0 6-12 10-12h3m-3-3 3 3-3 3" />
                </svg>
              </button>
              <button ref={closeRef} className={styles.close} type="button" onClick={closeGallery}>
                Back to 404
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </nav>
            <div ref={worldRef} className={styles.world}>
              <h2 id="project-gallery-title">All <em>projects</em></h2>
              <ul ref={wallRef} className={styles.projects}>
                {projectOrder.map((project) => (
                  <li key={project.id} className={styles.project} data-artwork={Boolean(project.src)}>
                    <Link href={project.href} prefetch={false} className={styles.projectLink}>
                      <div className={styles.tile}>
                        <ProjectSand src={project.src} title={project.title} reducedMotion={reducedMotion} />
                      </div>
                      <span className={styles.projectTitle}>{project.title}<span className={styles.projectArrow}><Arrow /></span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div ref={portraitRef} className={`${styles.opening} ${styles.flightPreview}`} aria-hidden="true">
            <span ref={flightCollageRef} className={styles.collage}>{previewImages}</span>
          </div>
        </div>
        <div ref={rimRef} className={styles.rim} aria-hidden="true" />
      </dialog>
    </section>
  );
}
