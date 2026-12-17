import { schoolDeadlines } from "@/lib/school-deadlines";

export const dynamic = "force-static";

export function GET() {
  return Response.json({ items: schoolDeadlines });
}
