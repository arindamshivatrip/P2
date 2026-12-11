import { MARKDOWN_CONTENT_TYPE } from "@/lib/agent/markdown";
import { portfolioSkillMarkdown } from "@/lib/agent/portfolio-skill";

export const dynamic = "force-static";

export function GET() {
  return new Response(portfolioSkillMarkdown, {
    headers: { "Content-Type": MARKDOWN_CONTENT_TYPE, "Access-Control-Allow-Origin": "*" }
  });
}
