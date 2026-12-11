"use client";

import { useEffect } from "react";
import { createPortfolioSearchTool } from "@/lib/agent/web-mcp";

type ModelContext = {
  registerTool(tool: ReturnType<typeof createPortfolioSearchTool>, options: { signal: AbortSignal }): Promise<void> | void;
  waitForToolsUntil?(promise: Promise<void>): void;
};

export function PortfolioWebMcp() {
  useEffect(() => {
    const context = (document as Document & { modelContext?: ModelContext }).modelContext
      ?? (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (typeof context?.registerTool !== "function") return;

    const controller = new AbortController();
    const registration = Promise.resolve().then(async () => {
      if (!controller.signal.aborted) {
        await context.registerTool(createPortfolioSearchTool(), { signal: controller.signal });
      }
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) console.warn("Portfolio WebMCP registration failed", error);
    });
    context.waitForToolsUntil?.(registration);
    return () => controller.abort();
  }, []);

  return null;
}
