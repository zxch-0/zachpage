import { NextResponse } from "next/server";
import { getContent, saveContent } from "@/src/lib/db";
import { getSession } from "@/src/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getContent();
  return NextResponse.json(content, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(request) {
  const { isOwner } = getSession();
  if (!isOwner) {
    return NextResponse.json({ error: "Accès réservé au propriétaire." }, { status: 403 });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }
  try {
    const saved = await saveContent(body);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("[content] sauvegarde impossible :", error);
    return NextResponse.json(
      { error: "Sauvegarde impossible (base de données non configurée ?)." },
      { status: 500 },
    );
  }
}
