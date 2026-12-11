"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ChatProvider, useArillm } from "@/components/arillm/chat-provider";
import { SELECTION_ROOT_ATTR, SelectionAsk } from "@/components/arillm/selection-ask";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { ProjectLink } from "@/lib/arillm/link-projects";
import { cn } from "@/lib/utils";

// The chat panel (and react-markdown) only downloads once someone opens it.
const ChatPanel = dynamic(
  () => import("@/components/arillm/chat-panel").then((mod) => mod.ChatPanel),
  { ssr: false }
);

type SiteChromeProps = {
  children: ReactNode;
  /** Project pages Ask Ari links to; built on the server from the project data. */
  projectLinks: ProjectLink[];
};

function ChromeWithChat({ children }: { children: ReactNode }) {
  const { open, hasOpened, backgroundRef } = useArillm();

  return (
    <>
      {/* On desktop the open drawer pushes the page left instead of covering it. */}
      <div
        ref={backgroundRef}
        className={cn(
          "flex min-h-screen flex-col transition-[padding] duration-300 ease-out motion-reduce:transition-none",
          open && "lg:pr-[380px]"
        )}
      >
        <a
          href="#main-content"
          className="fixed left-4 top-3 z-50 -translate-y-[200%] rounded-button bg-foreground px-4 py-3 text-background focus:translate-y-0"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 scroll-mt-20 focus-visible:-outline-offset-2"
          {...{ [SELECTION_ROOT_ATTR]: "" }}
        >
          {children}
        </main>
        <SiteFooter />
        <SelectionAsk />
      </div>
      {hasOpened ? <ChatPanel /> : null}
    </>
  );
}

export function SiteChrome({ children, projectLinks }: SiteChromeProps) {
  const pathname = usePathname();
  const isStandaloneRoute = pathname === "/mobile_card" || pathname === "/my_card";

  if (isStandaloneRoute) {
    return <>{children}</>;
  }

  return (
    <ChatProvider projectLinks={projectLinks}>
      <ChromeWithChat>{children}</ChromeWithChat>
    </ChatProvider>
  );
}
