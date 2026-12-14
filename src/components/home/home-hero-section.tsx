import Link from "next/link";
import { HeroAccentRule } from "@/components/home/hero-accent-rule";
import { HeroTrail } from "@/components/home/hero-trail";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BodyText } from "@/components/typography/body-text";
import { DisplayHeading } from "@/components/typography/display-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { heroContent } from "@/data/home";

export function HomeHeroSection() {
  return (
    <Section
      spacing="hero"
      className="relative pb-8 max-md:[&_[data-motion-reveal]]:!transform-none max-md:[&_[data-motion-reveal]]:!opacity-100 md:pb-10"
    >
      <HeroTrail />
      <Container className="relative z-10">
        <div className="flex flex-col justify-center md:min-h-[max(26rem,calc(100svh-16rem))]">
          <DisplayHeading className="text-display-xl" data-hero-protect="headline">
            <TextReveal
              lines={[
                <span key="line-1">I&apos;m Arindam.</span>,
                <span key="line-2">
                  I <span className="font-serif italic text-accent-strong">design</span> and{" "}
                  <span className="font-serif italic text-accent-strong">build</span>
                </span>,
                <span key="line-3">{heroContent.headlineSubject}</span>
              ]}
            />
          </DisplayHeading>

          <div data-hero-protect="rule" className="mt-6 max-w-[36rem] md:mt-8">
            <HeroAccentRule />
          </div>

          <Reveal delay={0.4}>
            <BodyText
              tone="secondary"
              className="mt-6 max-w-[58ch] text-body-lg md:mt-7"
              data-hero-protect="paragraph"
            >
              {heroContent.supporting}
            </BodyText>
          </Reveal>

          <Reveal delay={0.5}>
            <div data-hero-protect="cta" className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button asChild className="whitespace-nowrap">
                <Link href="/contact">{heroContent.primaryCta}</Link>
              </Button>
              <a
                href="#selected-work"
                className="inline-flex min-h-10 items-center font-body text-sm text-text-secondary underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-current"
              >
                See selected work
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
