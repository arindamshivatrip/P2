import type { Metadata } from "next";
import { contactContent } from "@/data/contact";
import { siteMeta } from "@/data/site";
import type { Project } from "@/types/project";

const personId = `${siteMeta.url}/#person`;
const websiteId = `${siteMeta.url}/#website`;

type PageMetadataInput = {
  /** Segment for the <title> template (e.g. "Work"), or a full title when `absolute` is set. */
  title: string;
  description: string;
  /** Canonical path, e.g. "/work". Resolved against metadataBase for absolute URLs. */
  path: string;
  /** OG/Twitter image path. Falls back to the sitewide default. */
  image?: string;
  imageAlt?: string;
  /** Use `title` verbatim (no "%s — Arindam Tripathi" template). For the homepage. */
  absolute?: boolean;
};

/**
 * Builds a complete, consistent Metadata object (title, description, canonical,
 * OpenGraph, Twitter) for a page. Relative `path`/`image` values are resolved
 * against `metadataBase` (set in the root layout) into absolute URLs.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  absolute = false
}: PageMetadataInput): Metadata {
  const ogImage = image ?? siteMeta.ogImage;
  const fullTitle = absolute ? title : `${title} — ${siteMeta.name}`;

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteMeta.name,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: ogImage, alt: imageAlt ?? siteMeta.ogImageAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage]
    }
  };
}

const absoluteUrl = (path: string): string =>
  path.startsWith("http") ? path : `${siteMeta.url.replace(/\/$/, "")}${path}`;

/**
 * Picks a project's OG image, but only when a real (non-placeholder) asset
 * exists on disk. Returns undefined so callers fall back to the sitewide
 * default rather than sharing a generic placeholder card.
 */
export function projectOgImage(
  availability: { coverImage: boolean; thumbnail: boolean },
  project: { coverImage?: string; thumbnail?: string }
): string | undefined {
  const isReal = (path?: string): path is string =>
    typeof path === "string" && !path.includes("placeholder");

  if (availability.coverImage && isReal(project.coverImage)) {
    return project.coverImage;
  }
  if (availability.thumbnail && isReal(project.thumbnail)) {
    return project.thumbnail;
  }
  return undefined;
}

export function projectMetadataDescription({ summary, oneLiner }: Pick<Project, "summary" | "oneLiner">): string {
  const maxLength = 155;
  if (summary.length <= maxLength) return summary;
  if (oneLiner.length <= maxLength) return oneLiner;

  const lead = oneLiner.slice(0, maxLength).match(/^(.+?)(?:[:;]|, with )/)?.[1];
  if (lead) return `${lead}.`;

  return `${oneLiner.slice(0, maxLength - 1).replace(/\s+\S*$/, "")}…`;
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: siteMeta.formalName,
    alternateName: siteMeta.name,
    url: siteMeta.url,
    email: contactContent.primaryCta.href.replace(/^mailto:/, ""),
    jobTitle: siteMeta.jobTitle,
    description: siteMeta.description,
    image: absoluteUrl(siteMeta.portrait),
    sameAs: siteMeta.sameAs,
    affiliation: {
      "@type": "CollegeOrUniversity",
      "@id": "https://umd.edu/#organization",
      name: "University of Maryland"
    },
    mainEntityOfPage: { "@id": websiteId }
  };
}

export function aboutProfileJsonLd(description: string) {
  const { "@context": context, ...person } = personJsonLd();
  const url = absoluteUrl("/about");
  return {
    "@context": context,
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: `About ${siteMeta.formalName}`,
    description,
    isPartOf: { "@id": websiteId },
    mainEntity: person
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteMeta.name,
    url: siteMeta.url,
    description: siteMeta.description,
    publisher: { "@id": personId }
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const lastItem = items[items.length - 1];
  const listUrl = absoluteUrl(lastItem?.path ?? "/");

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${listUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      "@id": `${listUrl}#breadcrumb-item-${index + 1}`,
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function projectCreativeWorkJsonLd(project: Project) {
  const pageUrl = absoluteUrl(`/${project.section}/${project.slug}`);
  const teamContributors = (project.meta.team ?? [])
    .filter((name) => ![siteMeta.name, siteMeta.formalName].includes(name))
    .map((name) => ({ "@type": "Person", "@id": `${pageUrl}#contributor-${encodeURIComponent(name)}`, name }));
  const contributors = [{ "@id": personId }, ...teamContributors];
  const hasNamedEvent =
    project.entryType === "hackathon" || /competition/i.test(project.projectTypeLine ?? "");
  const event =
    hasNamedEvent && project.meta.org
      ? {
          "@type": "Event",
          "@id": `${pageUrl}#event`,
          name: project.meta.org,
          ...(project.meta.eventDates
            ? { startDate: project.meta.eventDates.start, endDate: project.meta.eventDates.end }
            : {}),
          ...(project.meta.location
            ? { location: { "@type": "Place", "@id": `${pageUrl}#event-location`, name: project.meta.location } }
            : {})
        }
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${pageUrl}#creative-work`,
    url: pageUrl,
    name: project.title,
    description: projectMetadataDescription(project),
    contributor: contributors,
    temporalCoverage: project.meta.dateRange,
    ...(event ? { about: event } : {})
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  publishedDate
}: {
  title: string;
  description: string;
  path: string;
  publishedDate: string;
}) {
  const pageUrl = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    url: pageUrl,
    mainEntityOfPage: { "@id": pageUrl },
    headline: title,
    description,
    datePublished: publishedDate,
    author: { "@id": personId },
    publisher: { "@id": personId },
    isPartOf: { "@id": websiteId }
  };
}
