import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { excon, instrumentSerif, neueRegrade } from "@/app/fonts";
import { SiteChrome } from "@/components/layout/site-chrome";
import { getProjectLinks } from "@/lib/arillm/project-links";
import { agentSearchDiscovery } from "@/lib/agent/search-discovery";
import { PortfolioWebMcp } from "@/components/agent/portfolio-web-mcp";
import { siteMeta } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.url),
  title: {
    default: siteMeta.title,
    template: `%s — ${siteMeta.name}`
  },
  description: siteMeta.description,
  applicationName: siteMeta.name,
  authors: [{ name: siteMeta.formalName, url: siteMeta.url }],
  creator: siteMeta.formalName,
  other: {
    "agent:endpoint": agentSearchDiscovery.endpoint,
    "agent:instructions": agentSearchDiscovery.instructions,
    "agent:method": agentSearchDiscovery.method,
    "agent:documentation": agentSearchDiscovery.documentation
  },
  openGraph: {
    type: "website",
    siteName: siteMeta.name,
    url: siteMeta.url,
    title: siteMeta.title,
    description: siteMeta.description,
    images: [{ url: siteMeta.ogImage, alt: siteMeta.ogImageAlt }]
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
    images: [siteMeta.ogImage]
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ],
    apple: [{ url: "/favicon-180.png", sizes: "180x180", type: "image/png" }]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${neueRegrade.variable} ${instrumentSerif.variable} ${excon.variable}`}
    >
      <head>
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <noscript>
          <style>{`[data-motion-reveal] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <SiteChrome projectLinks={getProjectLinks()}>{children}</SiteChrome>
        <PortfolioWebMcp />
        <Analytics />
      </body>
    </html>
  );
}
