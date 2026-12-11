import { MotionClip } from "@/components/projects/motion-clip";
import type { ProjectVideo } from "@/types/project";

export function ProjectCoverLoop({ video, title }: { video: ProjectVideo; title?: string }) {
  return (
    <MotionClip
      fill
      controlPosition={video.controlPosition}
      src={video.src}
      webm={video.webm}
      poster={video.poster}
      label={video.title ?? title ?? "project preview"}
    />
  );
}
