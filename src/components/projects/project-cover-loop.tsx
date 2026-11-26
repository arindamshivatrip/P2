"use client";

import { useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import type { ProjectVideo } from "@/types/project";

export function ProjectCoverLoop({ video }: { video: ProjectVideo }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  if (prefersReducedMotion !== false) return null;

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={video.src}
        poster={video.poster}
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="absolute bottom-3 right-3 min-h-8 rounded-full bg-black/75 px-3 font-body text-xs text-white transition-colors hover:bg-black"
        onClick={() => {
          const player = videoRef.current;
          if (!player) return;
          if (player.paused) {
            void player.play().catch(() => {});
          } else {
            player.pause();
          }
        }}
      >
        {playing ? "Pause cover animation" : "Play cover animation"}
      </button>
    </>
  );
}
