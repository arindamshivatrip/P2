import type { Metadata } from "next";
import Link from "next/link";
import { HomeCtaSection } from "@/components/home/home-cta-section";
import { HomeHeroSection } from "@/components/home/home-hero-section";
import { HomeLensesSection } from "@/components/home/home-lenses-section";
import { HomeSelectedProjectsSection } from "@/components/home/home-selected-projects-section";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { siteMeta } from "@/data/site";
import { getWritingHref, writingEntries } from "@/data/writing";
import { buildPageMetadata, personJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: siteMeta.title,
  description: siteMeta.description,
  path: "/",
  absolute: true
});

export default function HomePage() {
  const [latestWriting] = writingEntries;

  return (
    <>
      <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
      <HomeHeroSection />
      <HomeSelectedProjectsSection />
      {latestWriting ? (
        <aside aria-label="Latest writing">
          <Container>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-border py-4">
              <span className="text-label-lg uppercase text-text-muted">Latest writing</span>
              <Link
                href={getWritingHref(latestWriting.slug)}
                className="text-body underline decoration-accent underline-offset-4 hover:decoration-foreground max-[360px]:text-caption"
              >
                {latestWriting.title} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Container>
        </aside>
      ) : null}
      <HomeLensesSection />
      <HomeCtaSection />
    </>
  );
}
