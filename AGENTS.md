# Portfolio UI approval

Before implementing a visual or interaction change, show Ari the specific proposal and ask for approval. A sketch or existing-page screenshot can clarify the change. Implement and publish the approved changes.

# Portfolio project publishing rule

Every new public project or experiment requires a complete publishing pass in the same change. Apply the relevant checks again when a project is renamed, moved, hidden, or substantially revised. Keep drafts private until the pass is complete.

1. Register the project in `src/data/projects.ts` through the shared project data. Use a unique, stable slug and include its public title, summary, role, dates, and relevant media and links. Confirm the event, team, awards, and outcomes against approved sources. Follow [CASE_STUDY_GUIDE.md](CASE_STUDY_GUIDE.md) for the page and keep confidential details out of public files and assistant answers.
2. Verify the canonical detail page and its entry on `/work` or `/experiments`. Check the published title and description, social preview, case-study JSON-LD, and media at desktop and mobile widths. Review homepage selection as a separate editorial decision. Every public project must remain reachable through the full index.
3. Verify the same canonical URL and public facts across `sitemap.xml`, the Markdown detail page and its `Link` header, `llms.txt`, `llms-full.txt`, public search, and MCP project listing and lookup. These surfaces derive from the project registry. Fix the shared data or renderer when they disagree. WebMCP uses public search, so verify that a project-specific query finds the case study.
4. Update Ask Ari in the same change. Add or revise a factual entry with the canonical case-study link in `content/ari.md` and project-specific starter questions in `src/lib/arillm/starters.ts`. Review `src/lib/arillm/followups.ts` for relevant follow-up prompts and `src/lib/arillm/project-links.ts` for aliases that need to resolve. Verify a question about the project’s role, approach, or outcome against the sources. Update CV, About, and related writing only where their claims or links are affected.
5. Before calling the project complete, run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`. Check the detail page, its listing, and agent discovery on a production preview. Once deployed, verify the live URLs and use Google Search Console URL Inspection when available. Record any pending deployment or indexing check in the handoff.
