import { NextResponse } from "next/server";
import { getUpload } from "@/src/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_req, { params }) {
  try {
    const row = await getUpload(params.id);
    if (!row) return new NextResponse("Introuvable", { status: 404 });
    return new NextResponse(row.data, {
      status: 200,
      headers: {
        "Content-Type": row.mimeType,
        "Content-Length": String(row.data.length),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Erreur de stockage", { status: 500 });
  }
}
