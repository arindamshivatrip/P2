"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import type { ProjectVideo } from "@/types/project";

type MotionClipProps = {
  src: string;
  webm?: string;
  poster?: string;
  width?: number;
  height?: number;
  label?: string;
  className?: string;
  fill?: boolean;
  controlPosition?: ProjectVideo["controlPosition"];
  threshold?: number;
};

// Withhold the source URLs until playback, even in browsers that ignore preload.
// Attach both formats synchronously so a tap can play within the user gesture.
function playClip(player: HTMLVideoElement) {
  if (!player.querySelector("source[src]")) {
    for (const source of player.querySelectorAll("source[data-src]")) {
      source.setAttribute("src", source.getAttribute("data-src")!);
    }
    player.load();
  }
  void player.play().catch(() => {});
}

export function MotionClip({
  src,
  webm,
  poster,
  width,
  height,
  label,
  className,
  fill = false,
  controlPosition = "bottom-right",
  threshold = 0
}: MotionClipProps) {
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = videoRef.current;
    if (!player) return;
    if (reduced !== false) player.pause();
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < threshold) {
        player.pause();
      } else if (reduced === false && !manuallyPaused.current) {
        playClip(player);
      }
    }, { threshold });
    observer.observe(player);
    return () => observer.disconnect();
  }, [reduced, src, threshold]);

  function togglePlayback() {
    const player = videoRef.current;
    if (!player) return;
    manuallyPaused.current = !player.paused;
    if (player.paused) playClip(player);
    else player.pause();
  }

  const action = playing ? "Pause" : "Play";
  return (
    <div className={cn(
      fill ? "absolute inset-0" : "relative overflow-hidden rounded-[0.85rem] border border-border/50 bg-surface",
      className
    )}>
      <video
        key={src}
        ref={videoRef}
        className={fill ? "h-full w-full bg-surface object-contain" : "block h-auto w-full"}
        width={width}
        height={height}
        poster={poster}
        aria-label={label}
        loop
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={togglePlayback}
      >
        {webm ? <source data-src={webm} type="video/webm" /> : null}
        <source data-src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        aria-label={action + " " + (label || "video")}
        className={cn(
          "absolute right-3 z-10 min-h-11 rounded-full bg-black/75 px-3 font-body text-xs text-white hover:bg-black focus-visible:ring-2 focus-visible:ring-white",
          controlPosition === "top-right" ? "top-3" : "bottom-3"
        )}
        onClick={togglePlayback}
      >
        {action}
      </button>
    </div>
  );
}
