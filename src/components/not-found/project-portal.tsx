"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { ProjectSand, projectImageSizes } from "./project-sand";
import styles from "./project-portal.module.css";

type PortalProject = {
  id: string;
  slug: string;
  title: string;
  href: string;
  src?: string;
};

const flightDuration = 760;
const flightEase = "cubic-bezier(.34,0,.24,1)";
const previewCount = 6;

// Keep each preview in the corresponding grid slot, even after a shuffle.
// Preserve the relative order of all remaining projects.
function previewsFirst(projects: PortalProject[]) {
  const previews = projects.filter((project) => project.src).slice(0, previewCount);
  return [...previews, ...projects.filter((project) => !previews.includes(project))];
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

export function ProjectPortal({ projects }: { projects: PortalProject[] }) {
  const reducedMotion = usePrefersReducedMotion() === true;
  const [projectOrder, setProjectOrder] = useState(() => previewsFirst(projects));
  const dialogRef = useRef<HTMLDialogElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLUListElement>(null);
  const openingRef = useRef<HTMLSpanElement>(null);
  const collageRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const flightRef = useRef<Animation[]>([]);
  const unlockScrollRef = useRef<(() => void) | undefined>(undefined);
  const previews = projectOrder.slice(0, previewCount);

  useEffect(() => () => {
    flightRef.current.forEach((animation) => animation.cancel());
    unlockScrollRef.current?.();
  }, []);

  function animateFlight(entering: boolean) {
    const dialog = dialogRef.current;
    const opening = openingRef.current;
    const stage = stageRef.current;
    const collage = collageRef.current;
    const wall = wallRef.current;
    const field = fieldRef.current;
    const world = worldRef.current;
    const controls = closeRef.current?.parentElement;
    if (!dialog || !opening || !stage || !collage || !wall || !field || !world || !controls) return;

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

    const radiusX = rect.width / 2;
    const radiusY = rect.height / 2;
    const fullScale = 1.04 * Math.hypot(
      Math.max(x - stageRect.left, stageRect.right - x) / radiusX,
      Math.max(y - stageRect.top, stageRect.bottom - y) / radiusY
    );
    const aperture = (scale: number) => `ellipse(${radiusX * scale}px ${radiusY * scale}px at ${x - stageRect.left}px ${y - stageRect.top}px)`;
    dialog.dataset.travel = entering ? "in" : "out";
    wall.getAnimations().forEach((animation) => animation.finish());

    // Measure before writing transforms. A rotated bounding box is larger
    // than its image, so recover the two local axes from the collage matrix.
    const matrix = new DOMMatrixReadOnly(getComputedStyle(collage).transform);
    const angle = Math.atan2(matrix.b, matrix.a);
    const zoom = Math.hypot(matrix.a, matrix.b) * rect.width / parseFloat(getComputedStyle(opening).width);
    const cells = new Map(Array.from(collage.querySelectorAll("img"), (image) => {
      const box = image.getBoundingClientRect();
      const style = getComputedStyle(image);
      return [image.dataset.project, {
        x: box.left + box.width / 2, y: box.top + box.height / 2,
        width: parseFloat(style.width) * zoom, height: parseFloat(style.height) * zoom,
        aspect: image.naturalWidth / image.naturalHeight
      }];
    }));
    const tiles = Array.from(wall.querySelectorAll<HTMLElement>("[data-project]"), (tile) => {
      const image = tile.querySelector("img");
      const inset = image ? parseFloat(getComputedStyle(image).paddingLeft) : 0;
      return { tile, image, inset, box: tile.getBoundingClientRect(), cell: cells.get(tile.dataset.project) };
    });

    const animate = (element: Element, frames: Keyframe[]) =>
      element.animate(frames, { duration: flightDuration, easing: flightEase, fill: "both" });
    // Open just ahead of the outer cards so their corners clear the zero.
    const reveal = animate(stage, [
      { clipPath: aperture(1), easing: "cubic-bezier(.33,.58,.67,.91)" },
      { clipPath: aperture(fullScale) }
    ]);
    const animations = [
      reveal,
      animate(field, [{ opacity: 0 }, { opacity: 1, offset: .38 }, { opacity: 1 }])
    ];
    const labels = world.querySelectorAll(`h2, .${styles.projectTitle}`);
    for (const label of [controls, ...Array.from(labels)]) {
      animations.push(animate(label, [
        { opacity: 0 }, { opacity: 0, offset: .72 }, { opacity: 1 }
      ]));
    }

    // The preview cards lead. Other projects grow near their slots so
    // offscreen rows never stream across the middle of the viewport.
    for (const { tile, image, inset, box, cell } of tiles) {
      const dx = (cell?.x ?? x) - (box.left + box.width / 2);
      const dy = (cell?.y ?? y) - (box.top + box.height / 2);
      const end = "translate(0px, 0px) rotate(0rad) scale(1, 1)";
      if (!cell) {
        const start = `translate(${dx * .12}px, ${dy * .12}px) rotate(${angle}rad) scale(0, 0)`;
        animations.push(animate(tile, [
          { transform: start }, { transform: start, offset: .48 }, { transform: end }
        ]));
        continue;
      }

      const sx = cell.width / box.width;
      const sy = cell.height / box.height;
      const distance = Math.hypot(dx, dy) / Math.hypot(stageRect.width, stageRect.height);
      // Let nearby cards lead without stopping them early. The outward
      // bend and the timing adjustment both vanish at the two endpoints.
      const lead = .24 * (1 - Math.min(1, distance * 2));
      const bend = Math.min(32, stageRect.width * .038);
      const path = Array.from({ length: 25 }, (_, step) => {
        const u = step / 24;
        const t = u + lead * u * (1 - u);
        const arc = 4 * t * (1 - t) * bend;
        const tx = dx * (1 - t) + arc * (cell.x - x) / radiusX;
        const ty = dy * (1 - t) + arc * (cell.y - y) / radiusY;
        const scaleX = sx * (1 - t) + t;
        const scaleY = sy * (1 - t) + t;
        const transform = `translate(${tx}px, ${ty}px) rotate(${angle * (1 - t)}rad) scale(${scaleX}, ${scaleY})`;
        return { t, scaleX, scaleY, transform };
      });
      const frames: Keyframe[] = path.map(({ transform }) => ({ transform }));
      frames[0] = { ...frames[0], borderRadius: "0px", boxShadow: "none", borderColor: "transparent" };
      animations.push(animate(tile, frames));

      // Use the same path for the inverse crop so the image keeps its
      // proportions while the frame changes from cover to contain.
      if (image && Number.isFinite(cell.aspect) && cell.aspect > 0) {
        const fit = Math.min((box.width - 2 - inset * 2) / cell.aspect, box.height - 2 - inset * 2);
        const cover = Math.max(cell.width / cell.aspect, cell.height);
        animations.push(animate(image, path.map(({ t, scaleX, scaleY }) => {
          const size = (1 - t) * cover / fit + t;
          return { transform: `scale(${size / scaleX}, ${size / scaleY})` };
        })));
      }
    }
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
      else releasePreview();
      delete dialog.dataset.travel;
      flightRef.current = [];
      animations.forEach((animation) => animation.cancel());
    };
  }

  // showModal makes the trigger inert. Keep its exact in-progress hover
  // frame until the gallery covers it, including when Escape reverses early.
  function holdPreview() {
    const button = buttonRef.current;
    const collage = collageRef.current;
    if (!button || !collage) return;
    const { transform, backgroundColor } = getComputedStyle(button);
    button.toggleAttribute("data-highlighted", button.matches(":hover, :focus-visible"));
    const crop = getComputedStyle(collage).transform;
    Object.assign(button.style, { transition: "none", transform, backgroundColor });
    Object.assign(collage.style, { transition: "none", transform: crop });
  }

  function releasePreview() {
    const button = buttonRef.current;
    const collage = collageRef.current;
    if (!button || !collage) return;
    button.removeAttribute("data-highlighted");
    Object.assign(button.style, { transition: "", transform: "", backgroundColor: "" });
    Object.assign(collage.style, { transition: "", transform: "" });
  }

  function openGallery() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    if (!reducedMotion) holdPreview();
    dialog.showModal();
    if (surfaceRef.current) surfaceRef.current.scrollTop = 0;
    closeRef.current?.focus({ preventScroll: true });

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
    if (!reducedMotion) animateFlight(true);
  }

  function closeGallery() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.dataset.travel === "out") return;
    if (reducedMotion) {
      dialog.close();
      return;
    }
    if (!flightRef.current.length) holdPreview();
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
    setProjectOrder(previewsFirst(shuffled));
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
    releasePreview();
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
            <span ref={collageRef} className={styles.collage} aria-hidden="true">
              {previews.map(({ id, src }) => src && (
                <Image key={id} data-project={id} src={src} alt="" width={160} height={120}
                  sizes={projectImageSizes} loading="eager" />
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
                      <div className={styles.tile} data-project={project.id}>
                        <ProjectSand src={project.src} title={project.title} reducedMotion={reducedMotion} eager={previews.includes(project)} />
                      </div>
                      <span className={styles.projectTitle}>{project.title}<span className={styles.projectArrow}><Arrow /></span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
