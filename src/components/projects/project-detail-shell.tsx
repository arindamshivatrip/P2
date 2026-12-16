import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BodyText } from "@/components/typography/body-text";
import { MediaCaption } from "@/components/typography/media-caption";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { DisplayHeading } from "@/components/typography/display-heading";
import { Section } from "@/components/layout/section";
import { ExperimentBackLink } from "@/components/experiments/experiment-back-link";
import { YouTubeEmbed } from "@/components/projects/youtube-embed";
import { ResearchMap } from "@/components/projects/research-map";
import { MotionClip } from "@/components/projects/motion-clip";
import { ProjectCoverLoop } from "@/components/projects/project-cover-loop";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { TrovePipeline } from "@/components/projects/trove-pipeline";
import { ReframedRecognition, ReframedWandCheck } from "@/components/projects/reframed-diagrams";
import { LightHelmetsPipeline } from "@/components/projects/light-helmets-pipeline";
import { LightHelmetsLandmarks } from "@/components/projects/light-helmets-landmarks";
import { LightHelmetsSeatingSearch } from "@/components/projects/light-helmets-seating-search";
import { LightHelmetsScanning } from "@/components/projects/light-helmets-scanning";
import { LightHelmetsReveal } from "@/components/projects/light-helmets-reveal";
import { LightHelmetsGapMeasurement, LightHelmetsShimComparison } from "@/components/projects/light-helmets-gap-measurement";
import { LightHelmetsStations } from "@/components/projects/light-helmets-stations";
import { SystemMap } from "@/components/projects/system-map";
import { getProjectCoverSrc } from "@/data/projects";
import { getFallbackCoverImage } from "@/components/work/tile-media";
import type {
  Project,
  ProjectDetailSection,
  ProjectDetailSectionInlineIllustration,
  ProjectDetailSectionInlineMedia
} from "@/types/project";

type ProjectDetailShellProps = {
  project: Project;
  hasCoverAsset?: boolean;
  hasVideoAsset?: boolean;
  footer?: ReactNode;
};

function getProjectTypeLine(project: Project): string {
  if (project.projectTypeLine) {
    return project.projectTypeLine;
  }

  if (project.contributionTag) {
    return `${project.entryType} - ${project.contributionTag}`;
  }

  return project.entryType;
}

function getMetaValues(project: Project) {
  return {
    role: project.detailMetadata?.role ?? project.role,
    team: project.detailMetadata?.team ?? project.metaStrip?.teamValue ?? "Not specified",
    timeline: project.detailMetadata?.timeline ?? project.meta.dateRange,
    skills: project.detailMetadata?.skills ?? project.tech
  };
}

function getPrimaryExternalCta(project: Project) {
  const chromeStoreLink = project.links?.find(
    (link) => link.kind === "external" && link.href.includes("chromewebstore.google.com")
  );
  if (chromeStoreLink) {
    return chromeStoreLink;
  }

  return project.links?.find((link) => link.kind === "external");
}

export function ProjectRelatedLinks({ links }: { links: NonNullable<Project["relatedLinks"]> }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-body text-caption">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="text-foreground underline decoration-accent underline-offset-[3px] hover:text-accent-strong"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ProjectSectionIndex({
  sections,
  className
}: {
  sections: ProjectDetailSection[];
  className?: string;
}) {
  return (
    <nav className={className} aria-label="Section index">
      <p className="font-body text-label uppercase text-foreground/72">Sections</p>
      <ol className="mt-2.5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="font-body text-caption leading-snug text-text-muted transition-colors hover:text-foreground"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ProjectDemoVideo({ media }: { media: ProjectDetailSectionInlineMedia["media"] }) {
  return (
    <video
      className="aspect-video w-full rounded-[0.85rem] bg-foreground object-contain"
      src={media.src}
      poster={media.poster}
      aria-label={media.title}
      controls
      playsInline
      preload="none"
    />
  );
}

function renderMediaBlock(section: ProjectDetailSection) {
  if (!section.media) {
    return (
      <div className="min-h-[220px] rounded-[0.85rem] bg-background/70 md:min-h-[320px]" aria-hidden="true" />
    );
  }

  const media = section.media;

  if (media.kind === "video") {
    if (media.controls) return <ProjectDemoVideo media={media} />;

    return (
      <div className="relative min-h-[220px] overflow-hidden rounded-[0.85rem] bg-background/70 md:min-h-[320px]">
        <MotionClip fill src={media.src} poster={media.poster} webm={media.webm} label={media.title ?? media.alt} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 to-black/25" />
      </div>
    );
  }

  return (
    <div
      className="min-h-[220px] rounded-[0.85rem] bg-cover bg-center md:min-h-[320px]"
      style={{ backgroundImage: `url(${media.src})` }}
      role="img"
      aria-label={media.alt ?? section.title}
    />
  );
}

function renderInlineMediaBlock(block: ProjectDetailSectionInlineMedia, key: string) {
  const mediaTopSpacing = block.spacing === "tight" ? "mt-3" : "mt-5";
  const captionTopSpacing = block.spacing === "tight" ? "mt-1.5" : undefined;
  const caption = block.caption ? (
    <MediaCaption as="p" className={captionTopSpacing}>{block.caption}</MediaCaption>
  ) : null;

  if (block.gallery?.length) {
    const grid = block.galleryLayout === "grid";
    return (
      <div key={key} className={mediaTopSpacing}>
        <div className={grid ? "grid gap-3 md:grid-cols-3" : "flex items-start gap-3 overflow-x-auto pb-1"}>
          {block.gallery.map((item) =>
            item.kind === "video" ? (
              <MotionClip
                key={item.src}
                src={item.src}
                webm={item.webm}
                poster={item.poster}
                width={item.width}
                height={item.height}
                label={item.alt}
                className={grid ? "aspect-[760/632] [&_video]:h-full [&_video]:object-cover" : "min-w-[9.5rem] flex-1"}
              />
            ) : (
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt ?? "Section media"}
                width={item.width ?? 390}
                height={item.height ?? 844}
                className={`rounded-[0.85rem] border border-border/50 ${grid
                  ? "aspect-[760/632] w-full object-cover"
                  : "h-auto min-w-[9.5rem] flex-1"}`}
                sizes={grid ? "(max-width: 767px) 100vw, 33vw" : "(max-width: 767px) 40vw, 240px"}
              />
            )
          )}
        </div>
        {caption}
      </div>
    );
  }

  if (block.secondaryMedia && (block.media.kind === "video" || block.secondaryMedia.kind === "video")) {
    const pair = [block.media, block.secondaryMedia];
    return (
      <div key={key} className={mediaTopSpacing}>
        <div className="grid items-start gap-3 md:grid-cols-2">
          {pair.map((item) =>
            item.kind === "video" ? (
              <MotionClip
                key={item.src}
                src={item.src}
                webm={item.webm}
                poster={item.poster}
                width={item.width}
                height={item.height}
                label={item.alt}
              />
            ) : (
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt ?? "Section media"}
                width={item.width ?? 1200}
                height={item.height ?? 800}
                className="h-auto w-full rounded-[0.85rem] border border-border/50"
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            )
          )}
        </div>
        {caption}
      </div>
    );
  }

  if (block.secondaryMedia) {
    const rightMedia = block.secondaryMedia;
    return (
      <div key={key} className={mediaTopSpacing}>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="relative h-[240px] overflow-hidden rounded-[0.85rem] bg-background/60 md:h-[320px]">
            <Image
              src={block.media.src}
              alt={block.media.alt ?? "Section media"}
              fill
              className="object-contain p-2"
              sizes="(max-width: 767px) 100vw, 50vw"
            />
          </div>
          <div className="relative h-[240px] overflow-hidden rounded-[0.85rem] bg-background/60 md:h-[320px]">
            <Image
              src={rightMedia.src}
              alt={rightMedia.alt ?? "Section media"}
              fill
              className="object-contain p-2"
              sizes="(max-width: 767px) 100vw, 50vw"
            />
          </div>
        </div>
        {caption}
      </div>
    );
  }

  if (block.media.kind === "video") {
    if (block.media.controls) {
      return (
        <figure key={key} className={mediaTopSpacing}>
          <ProjectDemoVideo media={block.media} />
          {block.caption ? (
            <MediaCaption className={captionTopSpacing}>{block.caption}</MediaCaption>
          ) : null}
        </figure>
      );
    }

    if (block.media.width && block.media.height) {
      return (
        <div key={key} className={mediaTopSpacing}>
          <div className={block.media.height > block.media.width ? "mx-auto max-w-[22rem]" : undefined}>
            <MotionClip
              src={block.media.src}
              webm={block.media.webm}
              poster={block.media.poster}
              width={block.media.width}
              height={block.media.height}
              label={block.media.alt}
            />
            {caption}
          </div>
        </div>
      );
    }

    return (
      <div key={key} className={mediaTopSpacing}>
        <div className="relative min-h-[220px] overflow-hidden rounded-[0.85rem] bg-background/70 md:min-h-[320px]">
          <MotionClip
            fill
            src={block.media.src}
            poster={block.media.poster}
            webm={block.media.webm}
            label={block.media.title ?? block.media.alt}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 to-black/25" />
        </div>
        {caption}
      </div>
    );
  }

  if (block.media.width && block.media.height) {
    return (
      <div key={key} className={mediaTopSpacing}>
        <Image
          src={block.media.src}
          alt={block.media.alt ?? "Section media"}
          width={block.media.width}
          height={block.media.height}
          className="h-auto w-full rounded-[0.85rem]"
          sizes="100vw"
        />
        {caption}
      </div>
    );
  }

  return (
    <div key={key} className={mediaTopSpacing}>
      <div className="relative h-[240px] overflow-hidden rounded-[0.85rem] bg-background/60 md:h-[360px]">
        <Image
          src={block.media.src}
          alt={block.media.alt ?? "Section media"}
          fill
          className="object-contain p-2"
          sizes="100vw"
        />
      </div>
      {caption}
    </div>
  );
}

function renderInlineLinks(line: string) {
  const parts: ReactNode[] = [];
  let cursor = 0;

  for (const match of line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)) {
    const [source, label, href] = match;
    parts.push(line.slice(cursor, match.index));
    parts.push(
      <a
        key={match.index}
        href={href}
        className="text-foreground underline decoration-accent underline-offset-[3px] hover:text-accent-strong"
      >
        {label}
      </a>
    );
    cursor = match.index + source.length;
  }

  return cursor ? [...parts, line.slice(cursor)] : line;
}

function renderLineWithLeadingEmphasis(line: string) {
  const match = line.match(/^\*\*(.+?)\*\*(?:\s*)(.*)$/);
  if (!match) {
    return renderInlineLinks(line);
  }

  const [, label, rest] = match;
  return (
    <>
      <strong className="text-foreground">{label}</strong>
      {rest ? (
        <>
          {" "}
          <span>{renderInlineLinks(rest)}</span>
        </>
      ) : null}
    </>
  );
}

const inlineIllustrationComponents = {
  "light-helmets-seating-search": LightHelmetsSeatingSearch,
  "light-helmets-gap-measurement": LightHelmetsGapMeasurement,
  "light-helmets-shim-comparison": LightHelmetsShimComparison,
  "light-helmets-scanning": LightHelmetsScanning
} satisfies Record<ProjectDetailSectionInlineIllustration["kind"], () => ReactNode>;

function renderSectionBody({ body: lines, inlineMedia, inlineIllustrations }: ProjectDetailSection) {
  const blocksByParagraph = new Map<number, ProjectDetailSectionInlineMedia[]>();
  const tightNextParagraphIndexes = new Set<number>();
  inlineMedia?.forEach((block) => {
    const existing = blocksByParagraph.get(block.afterParagraph) ?? [];
    existing.push(block);
    blocksByParagraph.set(block.afterParagraph, existing);
    if (block.spacing === "tight") {
      tightNextParagraphIndexes.add(block.afterParagraph);
    }
  });

  return (
    <>
      {lines.map((line, index) => (
        <div key={index}>
          {line.startsWith("### ") ? (
            <h3 className={`${index > 0 ? "mt-6 " : ""}font-display text-xl tracking-tight`}>
              {line.slice(4)}
            </h3>
          ) : (
            <BodyText
              tone="secondary"
              className={
                index > 0
                  ? (lines[index - 1].startsWith("### ") || tightNextParagraphIndexes.has(index) ? "mt-2" : "mt-3")
                  : ""
              }
            >
              {renderLineWithLeadingEmphasis(line)}
            </BodyText>
          )}
          {inlineIllustrations?.filter(({ afterParagraph }) => afterParagraph === index + 1).map(({ kind }) => {
            const Illustration = inlineIllustrationComponents[kind];
            return (
              <div key={kind} className="mt-4">
                <Illustration />
              </div>
            );
          })}
          {(blocksByParagraph.get(index + 1) ?? []).map((block, blockIndex) =>
            renderInlineMediaBlock(block, `${index + 1}-${blockIndex}`)
          )}
        </div>
      ))}
      {(blocksByParagraph.get(0) ?? []).map((block, blockIndex) =>
        renderInlineMediaBlock(block, `0-${blockIndex}`)
      )}
    </>
  );
}

function ProjectDetailSectionBlock({ section }: { section: ProjectDetailSection }) {
  if (
    section.type === "research-map" ||
    section.type === "system-map" ||
    section.type === "architecture" ||
    section.type === "trove-pipeline" ||
    section.type === "reframed-recognition" ||
    section.type === "light-helmets-pipeline" ||
    section.type === "light-helmets-landmarks" ||
    section.type === "light-helmets-stations"
  ) {
    return (
      <section id={section.id} className="scroll-mt-24 border-t border-border/40 pt-8">
        <h2 className="font-display text-display-xs tracking-tight">
          {section.title}
        </h2>
        {section.type === "trove-pipeline" ? <TrovePipeline /> : null}
        {section.type === "light-helmets-pipeline" ? <LightHelmetsPipeline /> : null}
        {section.type === "reframed-recognition" ? <ReframedRecognition /> : null}
        {section.body.length ? (
          <div className="mt-4 max-w-3xl">{renderSectionBody(section)}</div>
        ) : null}
        {section.type === "research-map" && section.researchMap ? <ResearchMap themes={section.researchMap} /> : null}
        {section.type === "system-map" && section.systemMap ? <SystemMap map={section.systemMap} /> : null}
        {section.type === "architecture" ? <ArchitectureDiagram /> : null}
        {section.type === "reframed-recognition" ? <ReframedWandCheck /> : null}
        {section.type === "light-helmets-landmarks" ? <LightHelmetsLandmarks /> : null}
        {section.type === "light-helmets-stations" ? <LightHelmetsStations /> : null}
        {section.caption ? <MediaCaption as="p">{section.caption}</MediaCaption> : null}
      </section>
    );
  }

  if (section.type === "text") {
    return (
      <section id={section.id} className="scroll-mt-24 border-t border-border/40 pt-8">
        <h2 className="font-display text-display-xs tracking-tight">
          {section.title}
        </h2>
        <div className="mt-4 max-w-3xl">{renderSectionBody(section)}</div>
      </section>
    );
  }

  if (section.type === "text-bullets") {
    return (
      <section id={section.id} className="scroll-mt-24 border-t border-border/40 pt-8">
        <h2 className="font-display text-display-xs tracking-tight">
          {section.title}
        </h2>
        <div className="mt-4 max-w-3xl">{renderSectionBody(section)}</div>
        {section.bullets?.length ? (
          <ul className="mt-4 space-y-2 font-body text-base leading-relaxed text-text-secondary">
            {section.bullets.map((bullet) => (
              <li key={bullet} className="pl-4">
                <span className="-ml-4 inline-block w-4 text-text-muted">-</span>
                {bullet}
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    );
  }

  if (section.type === "split-media") {
    const mediaFirst = section.layout === "media-left";

    return (
      <section id={section.id} className="scroll-mt-24 border-t border-border/40 pt-8">
        <h2 className="font-display text-display-xs tracking-tight">
          {section.title}
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 md:gap-6">
          {mediaFirst ? renderMediaBlock(section) : <div className="max-w-3xl">{renderSectionBody(section)}</div>}
          {mediaFirst ? <div className="max-w-3xl">{renderSectionBody(section)}</div> : renderMediaBlock(section)}
        </div>
        {section.caption ? (
          <MediaCaption as="p">{section.caption}</MediaCaption>
        ) : null}
      </section>
    );
  }

  if (section.type === "media") {
    return (
      <section id={section.id} className="scroll-mt-24 border-t border-border/40 pt-8">
        <h2 className="font-display text-display-xs tracking-tight">
          {section.title}
        </h2>
        <div className="mt-5">{renderMediaBlock(section)}</div>
        {section.caption ? (
          <MediaCaption as="p">{section.caption}</MediaCaption>
        ) : null}
      </section>
    );
  }

  if (section.type === "quote") {
    return (
      <section id={section.id} className="scroll-mt-24 border-t border-border/40 pt-8">
        <h2 className="font-display text-display-xs tracking-tight">
          {section.title}
        </h2>
        <blockquote className="mt-5 border-l border-border/70 pl-4 md:pl-6">
          {section.body.map((line, index) => (
            <p
              key={index}
              className={index > 0 ? "mt-3 font-serif text-xl italic text-foreground/85" : "font-serif text-xl italic text-foreground/85"}
            >
              {line}
            </p>
          ))}
        </blockquote>
        {section.caption ? (
          <MediaCaption as="p">{section.caption}</MediaCaption>
        ) : null}
      </section>
    );
  }

  return (
    <section id={section.id} className="scroll-mt-24 border-t border-border/40 pt-8">
      <h2 className="font-display text-display-xs tracking-tight">
        {section.title}
      </h2>
      <div className="mt-4 max-w-3xl">{renderSectionBody(section)}</div>
    </section>
  );
}

export function ProjectDetailShell({
  project,
  hasCoverAsset = false,
  hasVideoAsset = false,
  footer
}: ProjectDetailShellProps) {
  const subtitle = project.subtitle ?? project.oneLiner;
  const cover = getProjectCoverSrc(project);
  const fallbackCover = getFallbackCoverImage(project, "flagship");
  const hasRealCover = hasCoverAsset && !cover.includes("placeholder");
  const mediaBackground = hasRealCover ? `url(${cover})` : fallbackCover;
  const meta = getMetaValues(project);
  const primaryCta = getPrimaryExternalCta(project);
  const sections = project.detailSections ?? [];
  const hasStructuredSections = sections.length > 0;
  const isWork = project.section === "work";
  const workBackLink = (
    <Link
      href="/work"
      className="font-body text-label-lg uppercase text-text-muted transition-colors hover:text-foreground"
    >
      ← All work
    </Link>
  );

  return (
    <Section spacing="compact" className="pt-0 md:pt-0 pb-10 md:pb-14">
      <Container size="default">
        <div className="pt-6 md:pt-8">
          <div
            className={
              hasStructuredSections
                ? "lg:grid lg:grid-cols-[13.5rem_minmax(0,45rem)] lg:items-start lg:gap-x-24 lg:pl-2"
                : "mx-auto max-w-[46rem]"
            }
          >
            {hasStructuredSections ? (
              <aside className="hidden border-l border-border/45 pl-3 lg:sticky lg:top-24 lg:-mt-1 lg:block">
                {isWork ? null : <ExperimentBackLink />}
                <ProjectSectionIndex sections={sections} className={isWork ? undefined : "mt-6"} />
              </aside>
            ) : null}

            <div className="min-w-0">
              <div className={isWork
                ? "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
                : "flex flex-wrap items-center justify-between gap-2"}>
                {isWork ? workBackLink : null}
                <p className="font-body text-label uppercase text-text-muted">
                  {getProjectTypeLine(project)}
                </p>
              </div>

              <DisplayHeading as="h1" className={isWork ? "mt-4 text-display-md" : "mt-3 text-display-md"}>
                {project.title}
              </DisplayHeading>

              <BodyText tone="secondary" className="mt-3 text-lg md:text-xl">
                {subtitle}
              </BodyText>

              {primaryCta ? (
                <div className="mt-4">
                  <Button asChild variant="primary">
                    <a href={primaryCta.href} target="_blank" rel="noreferrer">
                      {primaryCta.label}
                    </a>
                  </Button>
                </div>
              ) : null}

              <div className="mt-6">
                {project.coverAnimation === "light-helmets-pad-reveal" ? (
                  <figure className="relative aspect-[1.53] overflow-hidden rounded-[0.95rem]">
                    <LightHelmetsReveal mode="hero" priority />
                  </figure>
                ) : project.youtube ? (
                  <YouTubeEmbed id={project.youtube.id} title={project.youtube.title} poster={cover} />
                ) : hasVideoAsset && project.video?.src && project.video.natural ? (
                  <figure>
                    <MotionClip
                      src={project.video.src}
                      webm={project.video.webm}
                      poster={project.video.poster}
                      label={project.video.title}
                    />
                    {project.heroCaption ? <MediaCaption>{project.heroCaption}</MediaCaption> : null}
                  </figure>
                ) : hasRealCover && !(hasVideoAsset && project.video?.src) ? (
                  // Image covers keep their own aspect ratio, so nothing is cropped at any width.
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="block h-auto w-full rounded-[0.95rem] bg-surface"
                      src={cover}
                      alt={project.heroCaption ?? ""}
                    />
                    {project.heroCaption ? <MediaCaption>{project.heroCaption}</MediaCaption> : null}
                  </figure>
                ) : (
                  <div
                    className="relative min-h-[280px] overflow-hidden rounded-[0.95rem] bg-cover bg-center md:min-h-[460px]"
                    style={{ backgroundImage: mediaBackground }}
                  >
                    {hasVideoAsset && project.video?.src ? (
                      <ProjectCoverLoop video={project.video} title={project.title} />
                    ) : null}
                  </div>
                )}
              </div>

              <dl className="mt-4 grid max-w-3xl gap-x-8 gap-y-4 border-t border-border/45 pt-3 font-body text-sm text-text-secondary sm:grid-cols-2">
                <div>
                  <dt className="text-label uppercase text-text-muted">Role</dt>
                  <dd className="mt-1.5 text-foreground/88">{meta.role}</dd>
                </div>
                {project.heroAward ? (
                  <div>
                    <dt className="text-label uppercase text-text-muted">Award</dt>
                    <dd className="mt-1.5 text-foreground/88">{project.heroAward}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-label uppercase text-text-muted">Team</dt>
                  <dd className="mt-1.5 text-foreground/88">{meta.team}</dd>
                </div>
                <div>
                  <dt className="text-label uppercase text-text-muted">Timeline</dt>
                  <dd className="mt-1.5 text-foreground/88">{meta.timeline}</dd>
                </div>
                <div className={project.heroAward ? "sm:col-span-2" : undefined}>
                  <dt className="text-label uppercase text-text-muted">Skills</dt>
                  {project.heroAward ? (
                    <dd className="mt-1.5 text-foreground/88">{meta.skills.join(", ")}</dd>
                  ) : (
                    <dd className="mt-1.5">
                      <ul className="space-y-1">
                        {meta.skills.map((skill) => (
                          <li key={skill} className="text-foreground/88">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  )}
                </div>
              </dl>

              {project.relatedLinks?.length ? <ProjectRelatedLinks links={project.relatedLinks} /> : null}

              {hasStructuredSections ? (
                <div className="mt-10 space-y-10">
                  <ProjectSectionIndex sections={sections} className="lg:hidden" />

                  {sections.map((section) => (
                    <ProjectDetailSectionBlock key={section.id} section={section} />
                  ))}
                </div>
              ) : null}
              {footer}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
