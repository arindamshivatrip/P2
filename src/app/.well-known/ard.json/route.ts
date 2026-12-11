import { ardManifest } from "@/lib/agent/service-discovery";

export const dynamic = "force-static";

export function GET() {
  return Response.json(ardManifest, {
    headers: {
      "Content-Type": "application/ard+json",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
