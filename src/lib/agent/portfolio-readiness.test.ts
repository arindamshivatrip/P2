import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { GET as search } from "@/app/.well-known/search/route";
import { GET as robots } from "@/app/robots.txt/route";
import { GET as skills } from "@/app/.well-known/agent-skills/index.json/route";
import { GET as skill } from "@/app/.well-known/agent-skills/read-arindam-portfolio/SKILL.md/route";
import { GET as poppy } from "@/app/.well-known/poppy.json/route";
import { createPortfolioSearchTool } from "./web-mcp";

test("public search finds Piano Pal and validates user-supplied queries", async () => {
  const fetchSearch = (query: string) => search(new Request(`https://arindamtripathi.com/.well-known/search${query}`));
  const response = fetchSearch("?q=Piano+Pal");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/markdown/);
  assert.equal(response.headers.get("accept-query"), "q");
  assert.match(await response.text(), /^# Search results for: Piano Pal\n\n- \[Piano Pal\]\(https:\/\/arindamtripathi\.com\/work\/piano-pal\)/);
  for (const query of ["", "?q=+", "?q=a&q=b", `?q=${"x".repeat(257)}`]) {
    assert.equal(fetchSearch(query).status, 400);
  }
  const escaped = await fetchSearch("?q=%3Cscript%3E%0A%23").text();
  assert.ok(!escaped.includes("<script>"));
});

test("robots names AI crawlers and declares search and retrieval usage", async () => {
  const response = robots();
  const body = await response.text();
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain/);
  assert.match(body, /^User-agent: \*\nAllow: \/\nContent-Signal: search=yes, ai-input=yes$/m);
  assert.match(body, /^User-agent: GPTBot\nUser-agent: ChatGPT-User\nUser-agent: OAI-SearchBot$/m);
  assert.match(body, /^Sitemap: https:\/\/arindamtripathi\.com\/sitemap\.xml$/m);
  assert.doesNotMatch(body, /ai-train=/);
});

test("the discovery index hashes the exact bytes of the served skill", async () => {
  const manifest = await skills().json();
  const [entry] = manifest.skills;
  const response = skill();
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(manifest.$schema, "https://schemas.agentskills.io/discovery/0.2.0/schema.json");
  assert.equal(entry.url, `/.well-known/agent-skills/${entry.name}/SKILL.md`);
  assert.equal(entry.digest, `sha256:${createHash("sha256").update(bytes).digest("hex")}`);
  assert.ok(bytes.toString().startsWith(`---\nname: ${entry.name}\n`));
});

test("Personal Agent Protocol discovery describes public browsing", async () => {
  assert.deepEqual(await poppy().json(), {
    protocol_version: "1.0",
    organization: { name: "Arindam Tripathi", domain: "arindamtripathi.com" },
    web: {}
  });
});

test("WebMCP searches the same-origin public endpoint without credentials", async () => {
  const controller = new AbortController();
  const tool = createPortfolioSearchTool(async (url, options) => {
    assert.equal(url, "/.well-known/search?q=Piano+Pal");
    assert.equal(options?.credentials, "omit");
    assert.equal(options?.signal, controller.signal);
    return new Response("# Results");
  });
  assert.equal(tool.annotations.readOnlyHint, true);
  assert.deepEqual(await tool.execute({ query: " Piano Pal " }, { signal: controller.signal }), {
    content: [{ type: "text", text: "# Results" }]
  });
  await assert.rejects(tool.execute({ query: " " }), TypeError);
});
