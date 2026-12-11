import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { JsonLd } from "@/components/seo/json-ld";
import { DisplayHeading } from "@/components/typography/display-heading";
import { getWritingEntry, getWritingHref, writingEntries } from "@/data/writing";
import { articleJsonLd, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

type WritingEntryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return writingEntries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WritingEntryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getWritingEntry(slug);
  if (!entry) notFound();

  return buildPageMetadata({
    title: entry.title,
    description: entry.description,
    path: getWritingHref(slug)
  });
}

export default async function WritingEntryPage({ params }: WritingEntryPageProps) {
  const { slug } = await params;
  const entry = getWritingEntry(slug);
  if (!entry) notFound();

  return (
    <Section spacing="hero" className="pb-16 md:pb-24">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Writing", path: "/writing" },
            { name: entry.title, path: getWritingHref(slug) }
          ]),
          articleJsonLd({
            title: entry.title,
            description: entry.description,
            path: getWritingHref(slug),
            publishedDate: entry.publishedDate
          })
        ]}
      />
      <Container size="narrow">
        <article>
          <header className="border-b border-border pb-7 md:pb-9">
            <Link
              href="/writing"
              className="inline-flex items-center gap-2 text-label-lg uppercase text-text-muted hover:text-foreground"
            >
              <span aria-hidden="true">←</span> Writing
            </Link>
            <DisplayHeading className="mt-5 max-w-[24ch] text-display-md sm:mt-7">
              {entry.title}
            </DisplayHeading>
            <time dateTime={entry.publishedDate} className="mt-4 block text-body-sm text-text-muted">
              {entry.dateLabel}
            </time>
          </header>

          <div className="max-w-[70ch] pt-7 text-body-lg leading-relaxed text-text-secondary md:pt-9 [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-accent [&_a]:underline-offset-4 [&_a:hover]:decoration-foreground [&_em]:italic [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-display-xs [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:mb-2 [&_h3]:mt-7 [&_h3]:font-display [&_h3]:text-xl [&_h3]:text-foreground [&_p+p]:mt-4">
            <ReactMarkdown>{entry.body}</ReactMarkdown>
          </div>
        </article>
      </Container>
    </Section>
  );
}
