import { siteMeta } from "@/data/site";
import { PORTFOLIO_CONTENT_SIGNAL } from "@/lib/agent/search-discovery";

export const dynamic = "force-static";

const aiCrawlers = [
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-SearchBot",
  "Claude-User", "PerplexityBot", "Google-Extended", "CCBot", "Bytespider",
  "Applebot-Extended", "Meta-ExternalAgent", "Amazonbot"
];

export function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    `Content-Signal: ${PORTFOLIO_CONTENT_SIGNAL}`,
    "",
    ...aiCrawlers.map((agent) => `User-agent: ${agent}`),
    "Allow: /",
    `Content-Signal: ${PORTFOLIO_CONTENT_SIGNAL}`,
    "",
    `Sitemap: ${siteMeta.url}/sitemap.xml`,
    ""
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
