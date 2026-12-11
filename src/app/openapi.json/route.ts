import { OPENAPI_MEDIA_TYPE, searchOpenApi } from "@/lib/agent/service-discovery";

export const dynamic = "force-static";

export function GET() {
  return Response.json(searchOpenApi, {
    headers: {
      "Content-Type": OPENAPI_MEDIA_TYPE,
      "Access-Control-Allow-Origin": "*"
    }
  });
}
