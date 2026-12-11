import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { AboutPersonalStrip } from "@/components/about/about-personal-strip";
import { AboutSnapshot } from "@/components/about/about-snapshot";
import { JsonLd } from "@/components/seo/json-ld";
import { aboutProfileJsonLd, buildPageMetadata } from "@/lib/seo";

const description = "Arindam Tripathi’s path from computer engineering and product systems to human-computer interaction, XR, human-AI interaction, and research-led prototyping.";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description,
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutProfileJsonLd(description)} />
      <AboutHero />
      <AboutSnapshot />
      <AboutPersonalStrip />
    </>
  );
}
