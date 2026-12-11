import { createHash } from "node:crypto";
import { SUPPORTED_PROTOCOL_VERSIONS } from "@modelcontextprotocol/sdk/types.js";
import { siteMeta } from "@/data/site";
import {
  AGENT_API_DOCS_PATH,
  MCP_PATH,
  MCP_SERVER_CARD_MEDIA_TYPE,
  MCP_SERVER_INFO
} from "@/lib/agent/service-discovery";

// https://github.com/modelcontextprotocol/ext-server-card/blob/main/docs/discovery.md
const body = JSON.stringify({
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  ...MCP_SERVER_INFO,
  websiteUrl: new URL(AGENT_API_DOCS_PATH, siteMeta.url).href,
  remotes: [
    {
      type: "streamable-http",
      url: new URL(MCP_PATH, siteMeta.url).href,
      supportedProtocolVersions: SUPPORTED_PROTOCOL_VERSIONS.filter((version) => version >= "2025-03-26")
    }
  ]
});

const etag = `"${createHash("sha256").update(body).digest("hex")}"`;
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET",
  "Access-Control-Allow-Headers": "Content-Type, If-None-Match",
  "Access-Control-Expose-Headers": "ETag"
};
const cardHeaders = {
  ...corsHeaders,
  "Content-Type": MCP_SERVER_CARD_MEDIA_TYPE,
  "Cache-Control": "public, max-age=3600",
  ETag: etag
};

export function GET(request: Request) {
  const validators = request.headers.get("If-None-Match")?.split(",") ?? [];
  if (validators.some((tag) => tag.trim() === "*" || tag.trim().replace(/^W\//, "") === etag)) {
    return new Response(null, { status: 304, headers: cardHeaders });
  }
  return new Response(body, { headers: cardHeaders });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders });
}
