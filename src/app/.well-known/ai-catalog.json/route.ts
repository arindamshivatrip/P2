import { aiCatalog } from "@/lib/agent/service-discovery";

const catalogMediaType = "application/ai-catalog+json";

export function GET(request: Request) {
  // Offer generic JSON to clients explicitly requesting the legacy media type.
  const accept = request.headers.get("Accept")?.trim().toLowerCase();
  const mediaType = accept === "application/json" ? accept : catalogMediaType;
  return Response.json(aiCatalog, {
    headers: {
      "Content-Type": mediaType,
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
      Vary: "Accept"
    }
  });
}
