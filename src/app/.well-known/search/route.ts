import { MARKDOWN_CONTENT_TYPE } from "@/lib/agent/markdown";
import { searchSite } from "@/lib/agent/mcp";
import { AGENT_SEARCH_QUERY_LIMIT, AGENT_SEARCH_RESULT_LIMIT } from "@/lib/agent/search-discovery";

const headers = {
  "Accept-Query": "q",
  "Content-Type": MARKDOWN_CONTENT_TYPE,
  "X-Robots-Tag": "noindex"
};

function inlineText(value: string) {
  return value.replace(/\s+/g, " ").replace(/[\\`*_{}\[\]<>#~&|!]/g, "\\$&");
}

export function GET(request: Request) {
  const parameters = new URL(request.url).searchParams.getAll("q");
  const query = parameters[0]?.trim();
  if (parameters.length !== 1 || !query || [...parameters[0]].length > AGENT_SEARCH_QUERY_LIMIT) {
    return new Response(`# Search\n\nProvide one non-empty q query of up to ${AGENT_SEARCH_QUERY_LIMIT} characters.\n`, {
      status: 400,
      headers
    });
  }

  const hits = searchSite(query, AGENT_SEARCH_RESULT_LIMIT);
  const results = hits.map(({ title, url, snippet }) =>
    `- [${inlineText(title)}](${url}) — ${inlineText(snippet)}`
  );
  return new Response(
    `# Search results for: ${inlineText(query)}\n\n${results.join("\n") || "No matching public pages."}\n`,
    { headers }
  );
}
