import { ProjectPortal } from "@/components/not-found/project-portal";
import {
  getProjectDestinationHref,
  getVisibleProjects,
  PROJECT_PLACEHOLDER_COVER,
  PROJECT_PLACEHOLDER_THUMBNAIL
} from "@/data/projects";
import { getProjectAssetAvailability } from "@/lib/project-assets.server";

export default async function NotFound() {
  const projects = await Promise.all(getVisibleProjects().map(async (project) => {
    const availability = await getProjectAssetAvailability(project);
    const src = [
      availability.previewVideoPoster && project.previewVideo?.poster,
      availability.videoPoster && project.video?.poster,
      availability.thumbnail && project.thumbnail,
      availability.coverImage && project.coverImage,
      project.slug === "snapt" && "/images/experiments/snapt/popup-productized.png"
    ].find((asset): asset is string => Boolean(asset && asset !== PROJECT_PLACEHOLDER_THUMBNAIL && asset !== PROJECT_PLACEHOLDER_COVER));

    return {
      id: project.id,
      slug: project.slug,
      title: project.title,
      href: getProjectDestinationHref(project),
      src
    };
  }));

  return <ProjectPortal projects={projects} />;
}
