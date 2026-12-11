import { siteMeta } from "@/data/site";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    protocol_version: "1.0",
    organization: { name: siteMeta.name, domain: new URL(siteMeta.url).host },
    web: {}
  }, { headers: { "Access-Control-Allow-Origin": "*" } });
}
