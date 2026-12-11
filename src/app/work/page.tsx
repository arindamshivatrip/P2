import type { Metadata } from "next";
import { WorkCta } from "@/components/work/work-cta";
import { WorkGrid } from "@/components/work/work-grid";
import { WorkHeader } from "@/components/work/work-header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Work",
  description:
    "Selected case studies across XR, data-driven product systems, UX research, and interactive engineering.",
  path: "/work"
});

export default function WorkPage() {
  return (
    <>
      <WorkHeader />
      <WorkGrid section="work" />
      <WorkCta />
    </>
  );
}
