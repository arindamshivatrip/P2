"use client";

import { useState } from "react";

type YouTubeEmbedProps = {
  id: string;
  title: string;
  poster: string;
};

// Shows the poster until someone presses play, so YouTube's player and
// cookies only load for visitors who actually want the video.
export function YouTubeEmbed({ id, title, poster }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[0.95rem] bg-foreground">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="group absolute inset-0 h-full w-full"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" className="absolute inset-0 h-full w-full object-contain" />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/75 px-4 py-2 font-body text-sm text-white transition-colors group-hover:bg-black group-focus-visible:bg-black">
            <span aria-hidden="true">▶</span>
            Watch the video (7:44)
          </span>
        </button>
      )}
    </div>
  );
}
