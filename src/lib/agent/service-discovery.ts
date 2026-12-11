import { siteMeta } from "@/data/site";
import { AGENT_API_DOCS_PATH, AGENT_SEARCH_PATH, AGENT_SEARCH_QUERY_LIMIT, AGENT_SEARCH_RESULT_LIMIT } from "./search-discovery";

export { AGENT_API_DOCS_PATH } from "./search-discovery";
export const API_CATALOG_PATH = "/.well-known/api-catalog";
export const AI_CATALOG_PATH = "/.well-known/ai-catalog.json";
export const ARD_MANIFEST_PATH = "/.well-known/ard.json";
export const OPENAPI_PATH = "/openapi.json";
export const MCP_PATH = "/mcp";
export const MCP_SERVER_CARD_PATH = `${MCP_PATH}/server-card`;

export const OPENAPI_MEDIA_TYPE = "application/json";
export const MCP_SERVER_CARD_MEDIA_TYPE = "application/mcp-server-card+json";
export const MCP_SERVER_INFO = {
  name: "com.arindamtripathi/portfolio",
  version: "1.0.0",
  title: `${siteMeta.name} Portfolio MCP Server`,
  description: "Read-only tools for portfolio projects, site search, the CV, and contact information."
};

export const agentApiDocsTitle = `${siteMeta.name} Portfolio API and MCP Server`;
export const agentApiDocsDescription = "Search the portfolio in Markdown or connect an MCP client to read public case studies, background, and CV links.";
const canonical = (path: string) => new URL(path, siteMeta.url).href;
const hostname = new URL(siteMeta.url).hostname;

export function renderAgentApiDocsMarkdown(): string {
  return [
    `# ${agentApiDocsTitle}`,
    "",
    agentApiDocsDescription,
    "",
    "## Portfolio Search API",
    "",
    `Send a GET request to \`${AGENT_SEARCH_PATH}?q=your%20query\`. Pass one non-blank query of up to ${AGENT_SEARCH_QUERY_LIMIT} characters. The response contains up to ${AGENT_SEARCH_RESULT_LIMIT} matches with page links and excerpts in \`text/markdown\`. An invalid query returns HTTP 400.`,
    "",
    "~~~sh",
    `curl -H 'Accept: text/markdown' '${canonical(AGENT_SEARCH_PATH)}?q=passthrough%20AR'`,
    "~~~",
    "",
    `[OpenAPI description](${canonical(OPENAPI_PATH)}) · [Example search](${canonical(AGENT_SEARCH_PATH)}?q=passthrough%20AR)`,
    "",
    "## Portfolio MCP Server",
    "",
    `Configure a client for Streamable HTTP at \`${canonical(MCP_PATH)}\`. The server is read-only and requires no account or API key. The transport accepts JSON-RPC via POST.`,
    "",
    "~~~sh",
    `claude mcp add --transport http ari ${canonical(MCP_PATH)}`,
    "~~~",
    "",
    "- `list_projects` lists public projects and accepts optional filters.",
    "- `get_project` returns a case study by slug.",
    "- `search_site` finds relevant pages by keyword.",
    "- `get_cv`, `get_about`, and `get_contact` return profile details and public links.",
    "",
    `[MCP Server Card](${canonical(MCP_SERVER_CARD_PATH)}) · [API catalog](${canonical(API_CATALOG_PATH)}) · [Portfolio guide](${canonical("/llms.txt")})`,
    ""
  ].join("\n");
}

export const apiCatalog = {
  linkset: [
    {
      anchor: canonical(AGENT_SEARCH_PATH),
      "service-desc": [{ href: canonical(OPENAPI_PATH), type: OPENAPI_MEDIA_TYPE }],
      "service-doc": [{ href: canonical(AGENT_API_DOCS_PATH), type: "text/html" }]
    },
    {
      anchor: canonical(MCP_PATH),
      "service-desc": [{ href: canonical(MCP_SERVER_CARD_PATH), type: MCP_SERVER_CARD_MEDIA_TYPE }],
      "service-doc": [{ href: `${canonical(AGENT_API_DOCS_PATH)}#portfolio-mcp-server`, type: "text/html" }]
    }
  ]
};

const catalogEntries = [
  {
    identifier: `urn:air:${hostname}:portfolio:mcp`,
    displayName: MCP_SERVER_INFO.title,
    type: MCP_SERVER_CARD_MEDIA_TYPE,
    url: canonical(MCP_SERVER_CARD_PATH),
    description: MCP_SERVER_INFO.description,
    representativeQueries: [
      "Which public projects feature spatial computing?",
      "Get the full case study for Reframed and a link to Ari's CV."
    ]
  },
  {
    identifier: `urn:air:${hostname}:portfolio:search`,
    displayName: `${siteMeta.name} Portfolio Search API`,
    type: OPENAPI_MEDIA_TYPE,
    url: canonical(OPENAPI_PATH),
    description: "Keyword search across public portfolio content with links and excerpts in Markdown.",
    representativeQueries: [
      "Find portfolio case studies about passthrough AR.",
      "Search the portfolio for writing about human-computer interaction."
    ]
  }
];

export const aiCatalog = {
  specVersion: "0.9",
  host: {
    displayName: siteMeta.name,
    identifier: hostname,
    documentationUrl: canonical(AGENT_API_DOCS_PATH)
  },
  entries: catalogEntries
};

export const ardManifest = { entries: catalogEntries };

const markdownContent = { "text/markdown": { schema: { type: "string" } } };

export const searchOpenApi = {
  openapi: "3.1.1",
  info: {
    title: `${siteMeta.name} Portfolio Search API`,
    version: "1.0.0",
    description: "Keyword search of public portfolio projects, writing, and profile pages."
  },
  servers: [{ url: siteMeta.url }],
  externalDocs: { url: canonical(AGENT_API_DOCS_PATH) },
  paths: {
    [AGENT_SEARCH_PATH]: {
      get: {
        operationId: "searchPortfolio",
        summary: "Search the public portfolio",
        parameters: [
          {
            name: "q",
            in: "query",
            required: true,
            description: "Provide exactly one non-blank keyword query.",
            schema: { type: "string", minLength: 1, maxLength: AGENT_SEARCH_QUERY_LIMIT },
            example: "passthrough AR"
          }
        ],
        responses: {
          "200": {
            description: `Up to ${AGENT_SEARCH_RESULT_LIMIT} matches with page links and excerpts, or an empty result.`,
            headers: {
              "Accept-Query": {
                description: "Name of the search query parameter.",
                schema: { type: "string", const: "q" }
              }
            },
            content: markdownContent
          },
          "400": {
            description: "The query is missing, blank, repeated, or exceeds the character limit.",
            content: markdownContent
          }
        }
      }
    }
  }
};
