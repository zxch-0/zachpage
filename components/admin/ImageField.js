"use client";

import { useRef, useState } from "react";
import { Icons } from "./ui";

/** Téléverse une image (stockée en base) ou renseigne une URL. */
export default function ImageField({ label, value, onChange, aspect = "16 / 10", ratio }) {
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [urlMode, setUrlMode] = useState(false);
  const [urlValue, setUrlValue] = useState("");

  async function upload(file) {
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("Ce fichier n'est pas une image.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("Image trop lourde (8 Mo max).");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/uploads", {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Envoi impossible.");
      onChange(data.url);
    } catch (e) {
      setError(e.message || "Envoi impossible.");
    } finally {
      setBusy(false);
    }
  }

  function useUrl() {
    const url = urlValue.trim();
    if (!/^https?:\/\//i.test(url) && !url.startsWith("/")) {
      setError("URL invalide (http(s):// ou /chemin).");
      return;
    }
    setError("");
    onChange(url);
    setUrlMode(false);
    setUrlValue("");
  }

  return (
    <div>
      {label && <span className="field-label">{label}</span>}
      <div
        className="dropzone"
        data-drag={drag}
        style={{ padding: value ? 10 : 18 }}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          upload(e.dataTransfer.files?.[0]);
        }}
        onClick={() => !busy && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
      >
        {value ? (
          <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: ratio || aspect }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/55 opacity-0 transition-opacity hover:opacity-100">
              <span className="chip !border-white/30 !text-white">Changer</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-3" style={{ color: "var(--muted)" }}>
            <span style={{ color: "var(--accent)" }}>{busy ? "⏳" : Icons.image}</span>
            <span className="text-[12px]">
              {busy ? "Envoi en cours…" : "Clique ou dépose une image"}
            </span>
            <span className="text-[10.5px] opacity-70">PNG · JPG · WEBP · GIF · SVG — 8 Mo max</span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          upload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <div className="mt-2 flex flex-wrap items-center gap-2">
        {value && (
          <button type="button" className="chip" onClick={() => onChange("")}>
            Retirer
          </button>
        )}
        <button type="button" className="chip" onClick={() => setUrlMode((v) => !v)}>
          Utiliser une URL
        </button>
      </div>

      {urlMode && (
        <div className="mt-2 flex gap-2">
          <input
            className="input"
            placeholder="https://…"
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && useUrl()}
          />
          <button type="button" className="chip shrink-0" onClick={useUrl}>
            OK
          </button>
        </div>
      )}

      {error && (
        <p className="mt-2 text-[11.5px]" style={{ color: "#fca5a5" }}>
          {error}
        </p>
      )}
    </div>
  );
}
