import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { NextRequest } from "next/server";
import sitemap from "@/app/sitemap";
import { projects } from "@/data/projects";
import { siteMeta } from "@/data/site";
import { getStarters } from "@/lib/arillm/starters";
import { projectCreativeWorkJsonLd } from "@/lib/seo";
import { middleware } from "@/middleware";
import { renderLlmsFullTxt, renderLlmsTxt, renderMarkdownForPath } from "./markdown";
import { getProjectMarkdown, listProjects, searchSite } from "./mcp";

test("every public portfolio project reaches the publishing surfaces", () => {
  const sitemapUrls = new Set(sitemap().map(({ url }) => url));
  const mcpUrls = new Set(listProjects({}).map(({ url }) => url));
  const index = renderLlmsTxt();
  const bundle = renderLlmsFullTxt();
  const askAri = readFileSync("content/ari.md", "utf8");
  const listings = {
    work: renderMarkdownForPath("/work")?.body ?? "",
    experiments: renderMarkdownForPath("/experiments")?.body ?? ""
  };
  const generalStarters = getStarters(null);

  assert.equal(new Set(projects.map(({ slug }) => slug)).size, projects.length, "duplicate project slug");

  for (const project of projects) {
    const path = `/${project.section}/${project.slug}`;
    const url = `${siteMeta.url}${path}`;
    const markdown = renderMarkdownForPath(path);

    if (!project.visible) {
      assert.equal(markdown?.status, 404, path);
      assert.ok(!sitemapUrls.has(url) && !mcpUrls.has(url), `${path} leaked into discovery`);
      assert.ok(!index.includes(`](${url})`), `${path} leaked into llms.txt`);
      continue;
    }

    assert.ok(sitemapUrls.has(url), `${path} missing from sitemap`);
    assert.ok(mcpUrls.has(url), `${path} missing from MCP`);
    const indexLine = index.split("\n").find((line) => line.includes(`](${url})`));
    assert.ok(indexLine?.includes(project.role) && indexLine.includes(project.meta.dateRange), `${path} missing facts from llms.txt`);
    assert.ok(listings[project.section].includes(`](${url})`), `${path} missing from its public index`);
    assert.ok(bundle.includes(`Full case study with media: ${url}\n`), `${path} missing from llms-full.txt`);
    assert.equal(markdown?.status, 200, path);
    assert.ok(markdown.body.includes(`\n# ${project.title}\n`), `${path} Markdown title`);
    assert.ok(getProjectMarkdown(project.slug)?.startsWith(`# ${project.title}\n`), `${path} MCP detail`);
    assert.ok(searchSite(project.title, projects.length).some((hit) => hit.url === url), `${path} missing from search`);
    assert.equal(projectCreativeWorkJsonLd(project).url, url, `${path} JSON-LD canonical URL`);
    const html = middleware(new NextRequest(url, { headers: { Accept: "text/html" } }));
    assert.equal(html.headers.get("link"), `<${path}.md>; rel="alternate"; type="text/markdown"`, path);
    assert.ok(askAri.includes(`](${path})`) || askAri.includes(`](${url})`), `${path} missing a case-study link in content/ari.md`);
    assert.notDeepEqual(getStarters(path), generalStarters, `${path} missing dedicated Ask Ari starters`);
  }
});
