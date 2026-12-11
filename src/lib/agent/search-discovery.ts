import { siteMeta } from "@/data/site";

export const AGENT_SEARCH_PATH = "/.well-known/search";
export const AGENT_SEARCH_QUERY_LIMIT = 256;
export const AGENT_SEARCH_RESULT_LIMIT = 5;
export const AGENT_API_DOCS_PATH = "/docs/api";
export const PORTFOLIO_CONTENT_SIGNAL = "search=yes, ai-input=yes";

export const agentSearchDiscovery = {
  endpoint: `${siteMeta.url}${AGENT_SEARCH_PATH}?q={query}`,
  instructions: "Search public portfolio projects, writing, and profile pages by keyword. Results are returned in Markdown.",
  method: "GET",
  documentation: `${siteMeta.url}${AGENT_API_DOCS_PATH}`
} as const;

export function addAgentSearchFrontMatter(body: string) {
  const properties = Object.entries(agentSearchDiscovery)
    .map(([key, value]) => `  ${key}: ${JSON.stringify(value)}`);
  return ["---", "agent:", ...properties, "---", "", body].join("\n");
}
