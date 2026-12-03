import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BodyText } from "@/components/typography/body-text";
import { DisplayHeading } from "@/components/typography/display-heading";
import { TextReveal } from "@/components/ui/text-reveal";

export function ExperimentsHeader() {
  return (
    <Section spacing="compact" className="pt-5 pb-2 md:pt-6 md:pb-3">
      <Container>
        <DisplayHeading
          as="h1"
          className="text-display-lg"
        >
          <TextReveal
            lines={[
              <span key="experiments">Experiments</span>
            ]}
          />
        </DisplayHeading>
        <BodyText tone="secondary" className="mt-3 max-w-[62ch]">
          The lab side of the site — prototypes, game jams, and studies built to learn
          something specific. Some shipped, some are mid-experiment.{" "}
          <span className="font-serif italic">That&apos;s the point.</span>
        </BodyText>
      </Container>
    </Section>
  );
}
