import { NextResponse, type NextRequest } from "next/server";
import {
  MARKDOWN_CONTENT_TYPE,
  hasMarkdownView,
  prefersMarkdown,
  renderMarkdownForPath
} from "@/lib/agent/markdown";
import { AGENT_API_DOCS_PATH, PORTFOLIO_CONTENT_SIGNAL } from "@/lib/agent/search-discovery";

// Content negotiation for agents: `Accept: text/markdown` gets a Markdown view
// of the page (or a Markdown 404); everyone else gets the normal HTML. Markdown
// responses carry `Vary: Accept` so caches never hand them to browsers. Next
// replaces Vary on prerendered HTML pages, so the append below is best effort.
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (request.method !== "GET" && request.method !== "HEAD") return response;

  const path = request.nextUrl.pathname;
  if (/^\/(?:\.well-known|mcp)(?:\/|$)/.test(path)) return response;

  const explicit = path.endsWith(".md");
  const pagePath = path === "/index.md" ? "/" : explicit ? path.slice(0, -3) : path;
  if (explicit || prefersMarkdown(request.headers.get("accept"))) {
    const result = renderMarkdownForPath(pagePath);
    if (result) {
      return new NextResponse(request.method === "HEAD" ? null : result.body, {
        status: result.status,
        headers: {
          "Content-Type": MARKDOWN_CONTENT_TYPE,
          "Content-Signal": PORTFOLIO_CONTENT_SIGNAL,
          Vary: "Accept",
          "X-Robots-Tag": "noindex"
        }
      });
    }
  }

  if (!explicit && hasMarkdownView(pagePath)) {
    const alternate = path === "/" ? "/index.md" : `${path}.md`;
    const links = [`<${alternate}>; rel="alternate"; type="text/markdown"`];
    if (path === "/") {
      links.push(
        `</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`,
        `<${AGENT_API_DOCS_PATH}>; rel="service-doc"; type="text/html"`,
        `</.well-known/ard.json>; rel="ard"`,
        `</.well-known/ai-catalog.json>; rel="ai-catalog"`
      );
    }
    response.headers.set("Link", links.join(", "));
  }
  if (!explicit) response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  // Pages only: skip Next internals, API routes, and files with an extension
  // (public assets, sitemap.xml, robots.txt, llms.txt).
  matcher: [
    "/((?!_next/|api/|\\.well-known/|.*\\.[^/]+$).*)",
    "/((?!_next/|api/|\\.well-known/).+\\.md)"
  ]
};
