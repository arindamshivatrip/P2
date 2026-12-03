# Ari Portfolio Scaffold

This repository contains a scaffold-only pass for a modular Next.js portfolio foundation.

## Stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Framer Motion

## Key Foundations Included
- Tokenized light/dark theme variables in `src/app/globals.css`
- Font system:
  - Local: Neue Regrade (`src/app/fonts/neue-regrade`)
  - Local: Epoch (`src/app/fonts/epoch`)
  - Google: Instrument Serif (`next/font/google`)
- Reusable component layers:
  - `src/components/layout`
  - `src/components/typography`
  - `src/components/ui`
  - `src/components/home`
- Motion presets in `src/lib/motion.ts`
- Data placeholders in `src/data`
- Route placeholders for:
  - `/`
  - `/work`
  - `/experiments`
  - `/about`
  - `/contact`
  - `/cv`

## Custom 404 page

Unmatched URLs and missing project pages show a custom 404 with a link back home. The zero in `404` opens a full-screen gallery of published work and experiments. Project tiles preserve the full artwork and link to the corresponding project. Visitors can shuffle the gallery, and moving the pointer across a tile creates a liquid ripple. Keyboard controls and a reduced-motion view are available.

To preview it locally, start the development server and visit `/portal-preview`, an unmatched URL.

## Agent access
- `Accept: text/markdown` on any page returns a Markdown view (`src/middleware.ts`, `src/lib/agent/markdown.ts`)
- `/llms.txt` is a guide to the site for agents
- `/mcp` is a read-only MCP server (Streamable HTTP, stateless, no auth) with `list_projects`, `get_project`, `search_site`, `get_cv`, `get_about` and `get_contact` (`src/lib/agent/mcp.ts`). Rate-limited per IP through Upstash when it is configured. Try it with:
  ```bash
  claude mcp add --transport http ari https://arindamtripathi.com/mcp
  ```

## Development
```bash
npm install
npm run dev
```

## Troubleshooting
- If you see a hydration warning mentioning unexpected attributes like `bis_skin_checked`, it is usually caused by a browser extension injecting DOM attributes.
- Validate in an Incognito/Private window or disable the extension, then hard refresh (`Ctrl+Shift+R`).
- This warning is external to the app when those injected attributes appear.
P2
