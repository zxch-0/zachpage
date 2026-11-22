import { NextResponse } from "next/server";
import { getContent } from "@/src/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const { theme } = await getContent();
  return NextResponse.json(theme, { headers: { "Cache-Control": "no-store" } });
}
