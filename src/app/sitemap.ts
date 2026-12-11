import type { MetadataRoute } from "next";
import { siteMeta } from "@/data/site";
import { getWritingHref, writingEntries } from "@/data/writing";
import {
  experimentProjects,
  getExperimentDetailHref,
  getWorkDetailHref,
  workProjects
} from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteMeta.url.replace(/\/$/, "");

  const staticRoutes = [
    "/",
    "/work",
    "/experiments",
    "/writing",
    "/about",
    "/messages",
    "/contact",
    "/cv",
    "/privacy",
    "/privacy-policy"
  ];

  const projectRoutes = [
    ...workProjects.map((project) => getWorkDetailHref(project.slug)),
    ...experimentProjects.map((project) => getExperimentDetailHref(project.slug)),
    ...writingEntries.map((entry) => getWritingHref(entry.slug))
  ];

  return [...staticRoutes, ...projectRoutes].map((path) => ({
    url: `${base}${path}`
  }));
}
