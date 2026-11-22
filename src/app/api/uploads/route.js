import { NextResponse } from "next/server";
import { insertUpload } from "@/src/lib/db";
import { getSession } from "@/src/lib/auth";

export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024 * 1024; // 8 Mo
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif", "image/svg+xml"];

function extFor(mime) {
  switch (mime) {
    case "image/png": return "png";
    case "image/jpeg": return "jpg";
    case "image/webp": return "webp";
    case "image/gif": return "gif";
    case "image/avif": return "avif";
    case "image/svg+xml": return "svg";
    default: return "bin";
  }
}

export async function POST(request) {
  const { isOwner } = getSession();
  if (!isOwner) return NextResponse.json({ error: "Accès réservé." }, { status: 403 });

  const contentType = (request.headers.get("content-type") || "").split(";")[0].trim();
  let mime = "";
  let buffer;

  if (contentType === "application/json") {
    // Mode URL (image hébergée ailleurs) : on ne stocke rien
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
    }
    const url = typeof body?.url === "string" ? body.url.trim() : "";
    if (!/^https?:\/\//i.test(url) || url.length > 2000) {
      return NextResponse.json({ error: "URL invalide." }, { status: 400 });
    }
    return NextResponse.json({ url });
  }

  if (contentType === "multipart/form-data") {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400 });
    }
    mime = file.type || "application/octet-stream";
    if (!ALLOWED.includes(mime)) {
      return NextResponse.json({ error: `Format non supporté : ${mime}` }, { status: 415 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Fichier trop lourd (8 Mo max)." }, { status: 413 });
    }
    buffer = Buffer.from(await file.arrayBuffer());
  } else if (ALLOWED.includes(contentType)) {
    mime = contentType;
    const ab = await request.arrayBuffer();
    if (ab.byteLength > MAX_BYTES) {
      return NextResponse.json({ error: "Fichier trop lourd (8 Mo max)." }, { status: 413 });
    }
    buffer = Buffer.from(ab);
  } else {
    return NextResponse.json({ error: "Envoie un fichier image (multipart) ou une URL JSON." }, { status: 400 });
  }

  if (!buffer || buffer.length === 0) {
    return NextResponse.json({ error: "Fichier vide." }, { status: 400 });
  }

  try {
    const id = await insertUpload({ filename: `image.${extFor(mime)}`, mimeType: mime, data: buffer });
    return NextResponse.json({ url: `/api/uploads/${id}` });
  } catch (error) {
    console.error("[uploads] stockage impossible :", error);
    return NextResponse.json(
      { error: "Stockage indisponible (base de données non configurée ?)." },
      { status: 500 },
    );
  }
}
