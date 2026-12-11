import { portfolioSkillIndex } from "@/lib/agent/portfolio-skill";

export const dynamic = "force-static";

export function GET() {
  return Response.json(portfolioSkillIndex(), { headers: { "Access-Control-Allow-Origin": "*" } });
}
