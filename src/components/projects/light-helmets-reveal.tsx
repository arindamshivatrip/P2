"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./light-helmets-reveal.module.css";

type LightHelmetsRevealProps = {
  mode: "hero" | "thumbnail";
  priority?: boolean;
  className?: string;
};

const cutaways = "/images/projects/light-helmets";

export function LightHelmetsReveal({ mode, priority = false, className }: LightHelmetsRevealProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [paddedReady, setPaddedReady] = useState(false);
  const [bareReady, setBareReady] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const thumbnail = mode === "thumbnail";
  const sizes = thumbnail ? "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 540px" : "(max-width: 767px) 100vw, 720px";

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !paddedReady || !bareReady) return;

    const threshold = .25;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;
      setRevealing(true);
      observer.disconnect();
    }, { threshold });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [paddedReady, bareReady]);

  return (
    <div
      ref={frameRef}
      className={cn(styles.frame, thumbnail && styles.thumbnail, revealing && styles.revealing, className)}
    >
      <div className={styles.model}>
        <Image
          src={`${cutaways}/seating-fit-sk2-padding.webp`}
          alt="Football helmet cutaway showing teal pads between the shell and headform"
          fill
          sizes={sizes}
          priority={priority}
          className={styles.cutaway}
          onLoad={() => setPaddedReady(true)}
        />
        <Image
          src={`${cutaways}/seating-fit-sk2-geometry.webp`}
          alt=""
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          className={cn(styles.cutaway, styles.bare)}
          onLoad={() => setBareReady(true)}
        />
      </div>
      {thumbnail ? <span className={styles.sweep} aria-hidden="true" /> : null}
    </div>
  );
}
