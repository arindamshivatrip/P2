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

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

export function ProjectPortal({ projects }: { projects: PortalProject[] }) {
  const reducedMotion = usePrefersReducedMotion() === true;
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [projectOrder, setProjectOrder] = useState<PortalProject[]>(projects);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const thresholdRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLUListElement>(null);
  const openingRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const travelRef = useRef<Animation[]>([]);
  const portalPosters = previewSlugs.flatMap((slug) => projects.find((project) => project.slug === slug)?.src ?? []);

  useEffect(() => {
    if (!galleryOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      travelRef.current.forEach((animation) => animation.cancel());
    };
  }, [galleryOpen]);

  function travel(entering: boolean) {
    const dialog = dialogRef.current;
    const surface = surfaceRef.current;
    const opening = openingRef.current;
    const threshold = thresholdRef.current;
    if (!dialog || !surface || !opening || !threshold) return;

    const rect = opening.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const center = `${x}px ${y}px`;
    const aperture = (scale: number) => `ellipse(${rect.width * scale / 2}px ${rect.height * scale / 2}px at ${center})`;
    const fullScale = Math.max(innerWidth / rect.width, innerHeight / rect.height) * 3.5;

    travelRef.current.forEach((animation) => animation.cancel());
    surface.style.setProperty("--portal-origin", center);
    Object.assign(threshold.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
    dialog.dataset.travel = entering ? "in" : "out";

    const reveal = surface.animate(entering ? [
      { clipPath: aperture(1), offset: 0, easing: "ease-in-out" },
      { clipPath: aperture(.87), offset: .17, easing: "cubic-bezier(.58,.03,.14,1)" },
      { clipPath: aperture(fullScale), offset: .79 },
      { clipPath: aperture(fullScale), offset: 1 }
    ] : [
      { clipPath: aperture(fullScale) },
      { clipPath: aperture(1) }
    ], { duration: entering ? 1280 : 560, easing: entering ? "linear" : "cubic-bezier(.52,0,.22,1)", fill: "both" });

    const rings = Array.from(threshold.children, (ring, index) => ring.animate(entering ? [
      { scale: .84, opacity: 0 },
      { scale: 1, opacity: .9, offset: .18 },
      { scale: fullScale * 1.04, opacity: 0 }
    ] : [
      { scale: fullScale * 1.02, opacity: 0 },
      { opacity: .82, offset: .58 },
      { scale: 1, opacity: 0 }
    ], { duration: entering ? 830 : 510, delay: index * (entering ? 61 : 22), easing: "cubic-bezier(.5,0,.17,1)" }));

    travelRef.current = [reveal, ...rings];
    void reveal.finished.then(() => {
      delete dialog.dataset.travel;
      if (!entering) dialog.close();
      reveal.cancel();
    }, () => {});
  }

  function openGallery() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    if (surfaceRef.current) surfaceRef.current.scrollTop = 0;
    setGalleryOpen(true);
    closeRef.current?.focus({ preventScroll: true });
    if (!reducedMotion) travel(true);
  }

  function closeGallery() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.dataset.travel === "out") return;
    if (reducedMotion || dialog.dataset.travel === "in") {
      dialog.close();
      return;
    }
    travel(false);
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
    travelRef.current.forEach((animation) => animation.cancel());
    setGalleryOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  }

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
            <span className={styles.collage} aria-hidden="true">
              {portalPosters.map((src) => (
                // These small preview crops are decorative, and have a fixed CSS size.
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" decoding="async" />
              ))}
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
          <div className={styles.world}>
            <h2 id="project-gallery-title">All <em>projects</em></h2>
            {galleryOpen && (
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
            )}
          </div>
        </div>
        <div ref={thresholdRef} className={styles.threshold} aria-hidden="true"><i /><i /><i /><i /></div>
      </dialog>
    </section>
  );
}
