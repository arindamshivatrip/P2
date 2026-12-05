"use client";

import { useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type MotionClipProps = {
  src: string;
  webm?: string;
  poster?: string;
  width?: number;
  height?: number;
  label?: string;
  className?: string;
};

// A short silent loop shown at its own aspect ratio. It plays on its own unless the
// visitor prefers reduced motion, in which case it waits for them to press play.
export function MotionClip({ src, webm, poster, width, height, label, className }: MotionClipProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const autoplay = prefersReducedMotion === false;

  return (
    <div className={cn("group relative overflow-hidden rounded-[0.85rem] border border-border/50 bg-surface", className)}>
      <video
        ref={videoRef}
        key={autoplay ? "auto" : "manual"}
        className="block h-auto w-full"
        width={width}
        height={height}
        poster={poster}
        aria-label={label}
        autoPlay={autoplay}
        loop
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={() => {
          const player = videoRef.current;
          if (!player) return;
          if (player.paused) void player.play().catch(() => {});
          else player.pause();
        }}
      >
        {webm ? <source src={webm} type="video/webm" /> : null}
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        className="absolute bottom-2.5 right-2.5 min-h-7 rounded-full bg-black/70 px-2.5 font-body text-xs text-white opacity-0 transition-opacity hover:bg-black focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 group-hover:opacity-100"
        onClick={() => {
          const player = videoRef.current;
          if (!player) return;
          if (player.paused) void player.play().catch(() => {});
          else player.pause();
        }}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
