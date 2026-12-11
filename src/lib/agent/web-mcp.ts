import { AGENT_SEARCH_PATH, AGENT_SEARCH_QUERY_LIMIT } from "./search-discovery";

type ExecuteOptions = { signal?: AbortSignal };

export function createPortfolioSearchTool(fetcher = fetch) {
  return {
    name: "search_portfolio",
    title: "Search Arindam Tripathi’s portfolio",
    description: "Find public portfolio projects, writing, and profile pages by keyword.",
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", minLength: 1, maxLength: AGENT_SEARCH_QUERY_LIMIT } },
      required: ["query"],
      additionalProperties: false
    },
    async execute(input: { query?: unknown }, options?: ExecuteOptions) {
      const query = typeof input?.query === "string" ? input.query.trim() : "";
      if (!query || [...query].length > AGENT_SEARCH_QUERY_LIMIT) throw new TypeError("Invalid search query.");

      const response = await fetcher(`${AGENT_SEARCH_PATH}?${new URLSearchParams({ q: query })}`, {
        headers: { Accept: "text/markdown" },
        credentials: "omit",
        signal: options?.signal
      });
      if (!response.ok) throw new Error(`Portfolio search returned HTTP ${response.status}.`);
      return { content: [{ type: "text", text: await response.text() }] };
    }
  };
}
