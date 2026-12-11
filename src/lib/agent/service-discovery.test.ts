import assert from "node:assert/strict";
import { test } from "node:test";
import { LATEST_PROTOCOL_VERSION } from "@modelcontextprotocol/sdk/types.js";
import { GET as getAiCatalog } from "@/app/.well-known/ai-catalog.json/route";
import { GET as getApiCatalog } from "@/app/.well-known/api-catalog/route";
import { GET as getArdManifest } from "@/app/.well-known/ard.json/route";
import { GET as getSearch } from "@/app/.well-known/search/route";
import { POST as postMcp } from "@/app/mcp/route";
import { GET as getServerCard, OPTIONS as optionsServerCard } from "@/app/mcp/server-card/route";
import { GET as getOpenApi } from "@/app/openapi.json/route";
import { siteMeta } from "@/data/site";
import { agentSearchDiscovery, AGENT_SEARCH_PATH, AGENT_SEARCH_QUERY_LIMIT } from "./search-discovery";
import { renderAgentApiDocsMarkdown } from "./service-discovery";

const absolute = (path: string) => new URL(path, siteMeta.url).href;
const serverCardUrl = absolute("/mcp/server-card");
const docsUrl = absolute("/docs/api");

test("the RFC 9727 Linkset describes both public interfaces and their actual artifacts", async () => {
  const response = getApiCatalog();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"');
  const { linkset } = await response.json();
  assert.deepEqual(linkset, [
    {
      anchor: absolute("/.well-known/search"),
      "service-desc": [{ href: absolute("/openapi.json"), type: getOpenApi().headers.get("content-type") }],
      "service-doc": [{ href: docsUrl, type: "text/html" }]
    },
    {
      anchor: absolute("/mcp"),
      "service-desc": [{ href: serverCardUrl, type: getServerCard(new Request(serverCardUrl)).headers.get("content-type") }],
      "service-doc": [{ href: `${docsUrl}#portfolio-mcp-server`, type: "text/html" }]
    }
  ]);
});

test("the AI Catalog and ARD manifest advertise current public artifacts with search examples", async () => {
  const catalogUrl = absolute("/.well-known/ai-catalog.json");
  const catalogResponse = getAiCatalog(new Request(catalogUrl));
  const legacyResponse = getAiCatalog(new Request(catalogUrl, { headers: { Accept: "application/json" } }));
  const ardResponse = getArdManifest();
  assert.equal(catalogResponse.headers.get("content-type"), "application/ai-catalog+json");
  assert.equal(legacyResponse.headers.get("content-type"), "application/json");
  assert.equal(legacyResponse.headers.get("vary"), "Accept");
  assert.equal(ardResponse.headers.get("content-type"), "application/ard+json");
  for (const response of [catalogResponse, legacyResponse, ardResponse]) {
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), "*");
  }
  const catalog = await catalogResponse.json();
  const manifest = await ardResponse.json();
  assert.deepEqual(await legacyResponse.json(), catalog);
  assert.equal(catalog.specVersion, "0.9");
  assert.equal(catalog.host.documentationUrl, docsUrl);
  assert.deepEqual(manifest.entries, catalog.entries);
  assert.deepEqual(manifest.entries.map((entry: { url: string }) => entry.url), [serverCardUrl, absolute("/openapi.json")]);
  for (const entry of manifest.entries) {
    assert.match(entry.identifier, /^urn:air:arindamtripathi\.com:portfolio:[a-z]+$/);
    assert.equal("data" in entry, false);
    assert.ok(entry.representativeQueries.length >= 2 && entry.representativeQueries.length <= 5);
  }
});

test("the MCP Server Card matches live initialization and supports browser caching", async () => {
  const response = getServerCard(new Request(serverCardUrl, {
    headers: { Accept: "application/mcp-server-card+json" }
  }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "application/mcp-server-card+json");
  assert.match(response.headers.get("cache-control") ?? "", /public, max-age=3600/);
  const card = await response.json();
  assert.equal(card.$schema, "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json");
  assert.match(card.name, /^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/);
  assert.equal(card.websiteUrl, docsUrl);
  const [remote] = card.remotes;
  assert.equal(remote.url, absolute("/mcp"));
  assert.equal(remote.type, "streamable-http");
  assert.ok(remote.supportedProtocolVersions.includes(LATEST_PROTOCOL_VERSION));
  const initResponse = await postMcp(new Request(remote.url, {
    method: "POST",
    headers: { Accept: "application/json, text/event-stream", "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: LATEST_PROTOCOL_VERSION,
        capabilities: {},
        clientInfo: { name: "test", version: "0" }
      }
    })
  }));
  assert.equal(initResponse.status, 200);
  const { result } = await initResponse.json();
  assert.equal(result.protocolVersion, LATEST_PROTOCOL_VERSION);
  for (const key of ["name", "version", "title", "description"]) assert.equal(result.serverInfo[key], card[key]);

  const etag = response.headers.get("etag");
  assert.ok(etag);
  const notModified = getServerCard(new Request(serverCardUrl, { headers: { "If-None-Match": `W/${etag}` } }));
  assert.equal(notModified.status, 304);
  assert.equal(await notModified.text(), "");
  assert.equal(notModified.headers.get("etag"), etag);
  const preflight = optionsServerCard();
  assert.equal(preflight.status, 204);
  for (const cors of [response, notModified, preflight]) {
    assert.equal(cors.headers.get("access-control-allow-origin"), "*");
    assert.equal(cors.headers.get("access-control-allow-methods"), "GET");
    assert.match(cors.headers.get("access-control-allow-headers") ?? "", /If-None-Match/);
    assert.equal(cors.headers.get("access-control-expose-headers"), "ETag");
  }
});

test("OpenAPI and reader documentation describe the live Markdown search contract", async () => {
  const response = getOpenApi();
  assert.equal(response.status, 200);
  const description = await response.json();
  assert.match(description.openapi, /^3\.1\./);
  assert.equal(description.servers[0].url, siteMeta.url);
  assert.equal(description.externalDocs.url, agentSearchDiscovery.documentation);
  const endpoint = description.paths[AGENT_SEARCH_PATH].get;
  assert.deepEqual(endpoint.parameters[0].schema, { type: "string", minLength: 1, maxLength: AGENT_SEARCH_QUERY_LIMIT });
  assert.equal(endpoint.parameters[0].name, "q");
  assert.equal(endpoint.parameters[0].required, true);

  for (const url of [absolute(AGENT_SEARCH_PATH), absolute(`${AGENT_SEARCH_PATH}?q=XR`)]) {
    const result = getSearch(new Request(url));
    const mediaType = result.headers.get("content-type")?.split(";")[0] ?? "";
    assert.equal(mediaType, "text/markdown");
    assert.equal(endpoint.responses[result.status].content[mediaType].schema.type, "string");
  }
  const docs = renderAgentApiDocsMarkdown();
  assert.match(docs, /^# Arindam Tripathi Portfolio API and MCP Server\n/);
  for (const path of ["/openapi.json", "/mcp/server-card", "/.well-known/api-catalog", "/llms.txt"]) {
    assert.ok(docs.includes(`(${absolute(path)})`), path);
  }
});
