import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BodyText } from "@/components/typography/body-text";
import { DisplayHeading } from "@/components/typography/display-heading";
import { getWritingHref, writingEntries, writingIntro } from "@/data/writing";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Writing",
  description: writingIntro,
  path: "/writing"
});

export default function WritingPage() {
  const [latest, ...olderEntries] = writingEntries;

  return (
    <Section spacing="hero" className="pb-16 md:pb-24">
      <Container size="narrow">
        <header className="border-b border-border pb-8 md:pb-10">
          <DisplayHeading className="text-display-lg">Writing</DisplayHeading>
          <BodyText tone="secondary" className="mt-4 max-w-[50ch] text-body-lg">
            {writingIntro}
          </BodyText>
        </header>

        {latest ? (
          <article className="border-b border-border py-8 md:py-10">
            <time dateTime={latest.publishedDate} className="text-label-lg uppercase text-text-muted">
              {latest.dateLabel}
            </time>
            <DisplayHeading as="h2" className="mt-3 max-w-[28ch] text-display-sm">
              <Link href={getWritingHref(latest.slug)} className="hover:text-accent-strong">
                {latest.title}
              </Link>
            </DisplayHeading>
            <BodyText tone="secondary" className="mt-4 max-w-[52ch]">
              {latest.description}
            </BodyText>
          </article>
        ) : null}

        {olderEntries.length > 0 ? (
          <section aria-labelledby="writing-archive" className="mt-10 md:mt-14">
            <DisplayHeading as="h2" id="writing-archive" className="text-display-xs">
              Archive
            </DisplayHeading>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {olderEntries.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={getWritingHref(entry.slug)}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 hover:underline hover:decoration-accent hover:underline-offset-4"
                  >
                    <span className="text-body-lg">{entry.title}</span>
                    <time dateTime={entry.publishedDate} className="text-label uppercase text-text-muted">
                      {entry.dateLabel}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </Section>
  );
}
