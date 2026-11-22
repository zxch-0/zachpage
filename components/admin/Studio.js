"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_CONTENT } from "@/src/lib/content";
import { themeCssVars } from "@/src/lib/theme";
import ThemePanel from "./ThemePanel";
import { HeaderPanel, TabsPanel } from "./ContentPanel";
import { Icons } from "./ui";

const TABS = [
  { id: "theme", label: "Identité", icon: "◐" },
  { id: "header", label: "Accueil & menu", icon: "⌂" },
  { id: "tabs", label: "Onglets & blocs", icon: "▤" },
];

export default function Studio({ initial, user }) {
  const [content, setContent] = useState(initial || DEFAULT_CONTENT);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const [tab, setTab] = useState("theme");
  const [previewKey, setPreviewKey] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const toastTimer = useRef(null);
  const snapshot = useRef(JSON.stringify(initial || DEFAULT_CONTENT));

  const notify = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3200);
  }, []);

  useEffect(() => {
    const onBeforeUnload = (e) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content]);

  const update = (next) => {
    setContent(next);
    setDirty(JSON.stringify(next) !== snapshot.current);
  };

  const patch = (p) => update({ ...content, ...p });

  async function save() {
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Échec de l'enregistrement.");
      snapshot.current = JSON.stringify(data);
      setContent(data);
      setDirty(false);
      setPreviewKey((k) => k + 1);
      notify("Enregistré ✓ le site est à jour");
    } catch (e) {
      notify(e.message || "Erreur d'enregistrement");
    } finally {
      setSaving(false);
    }
  }

  const reset = () => {
    if (!window.confirm("Revenir au contenu par défaut ? Les modifications non enregistrées seront perdues.")) return;
    update(DEFAULT_CONTENT);
    notify("Contenu réinitialisé (pense à enregistrer)");
  };

  const vars = useMemo(() => themeCssVars(content.theme), [content.theme]);

  return (
    <div className="admin-root" style={vars}>
      <div className="contents">
        <header
          className="sticky top-0 z-30 border-b backdrop-blur-xl"
          style={{
            borderColor: "color-mix(in srgb, var(--text) 9%, transparent)",
            background: "color-mix(in srgb, var(--bg) 72%, transparent)",
          }}
        >
          <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-3 px-4 py-3">
            <a href="/" className="flex items-center gap-2 text-[13px] font-semibold" title="Voir le site">
              <span
                className="grid h-7 w-7 place-items-center rounded-lg text-[12px] font-bold text-white"
                style={{ background: "var(--grad)" }}
              >
                {(content.nav.logoText || "Z").slice(0, 1).toUpperCase()}
              </span>
              Studio
            </a>

            <span className="hidden h-4 w-px sm:block" style={{ background: "color-mix(in srgb, var(--text) 14%, transparent)" }} />

            <span className="hidden items-center gap-1.5 text-[11.5px] sm:flex" style={{ color: "var(--muted)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: dirty ? "#fbbf24" : "#4ade80" }} />
              {dirty ? "Modifications non enregistrées" : "Tout est enregistré"}
            </span>

            <div className="ml-auto flex items-center gap-2">
              <a href="/" target="_blank" rel="noreferrer" className="chip" title="Ouvrir le site">
                {Icons.external} <span className="hidden sm:inline">Voir</span>
              </a>
              <button
                type="button"
                className="chip"
                onClick={() => setShowPreview((v) => !v)}
                title="Afficher / masquer l'aperçu"
              >
                {Icons.eye} <span className="hidden sm:inline">Aperçu</span>
              </button>
              <button type="button" className="chip" onClick={reset} title="Tout réinitialiser">
                <span className="hidden sm:inline">Réinitialiser</span>
                <span className="sm:hidden">⟲</span>
              </button>
              <form action="/api/auth/logout" method="post">
                <button type="submit" className="chip" title={`Déconnexion (${user?.name || "Discord"})`}>
                  {Icons.logout}
                </button>
              </form>
              <button
                type="button"
                className="btn btn-primary !px-4 !py-2 !text-[12.5px]"
                onClick={save}
                disabled={saving}
                style={{ opacity: saving ? 0.7 : 1 }}
              >
                {saving ? "Enregistrement…" : dirty ? "Enregistrer" : "Enregistré"}
              </button>
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-[1500px] gap-4 px-4 py-4">
          <aside className="hidden w-[196px] shrink-0 md:block">
            <nav className="sticky top-[76px] space-y-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="admin-tab"
                  data-active={tab === t.id}
                  onClick={() => setTab(t.id)}
                >
                  <span className="text-[13px] opacity-80">{t.icon}</span>
                  {t.label}
                </button>
              ))}
              <div className="mt-4 rounded-xl border p-3 text-[11px] leading-relaxed" style={{ borderColor: "color-mix(in srgb, var(--text) 10%, transparent)", color: "var(--muted)" }}>
                <strong className="text-[color:var(--text)]">Astuce</strong>
                <br />
                Ctrl / ⌘ + S pour enregistrer.
                <br />
                Le site se met à jour dès l&apos;enregistrement.
              </div>
            </nav>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="mb-3 flex gap-1.5 overflow-x-auto md:hidden">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="chip shrink-0"
                  data-active={tab === t.id}
                  onClick={() => setTab(t.id)}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            <div className={showPreview ? "grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]" : ""}>
              <div className="min-w-0">
                {tab === "theme" && <ThemePanel theme={content.theme} setTheme={(t) => patch({ theme: t })} />}
                {tab === "header" && <HeaderPanel content={content} patch={patch} />}
                {tab === "tabs" && <TabsPanel content={content} patch={patch} />}
              </div>

              {showPreview && (
                <div className="min-w-0">
                  <div className="sticky top-[76px]">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="field-label !mb-0">Aperçu en direct</span>
                      <div className="flex gap-1.5">
                        <button type="button" className="chip" onClick={() => setPreviewKey((k) => k + 1)} title="Recharger l'aperçu">
                          ⟳
                        </button>
                        <a href="/" target="_blank" rel="noreferrer" className="chip">
                          Ouvrir
                        </a>
                      </div>
                    </div>
                    <div className="preview-frame" style={{ height: "min(78vh, 860px)" }}>
                      <iframe
                        key={previewKey}
                        src="/"
                        title="Aperçu du site"
                        className="h-full w-full"
                        style={{ border: 0, background: "var(--bg)" }}
                      />
                    </div>
                    <p className="mt-2 text-[10.5px] leading-relaxed" style={{ color: "color-mix(in srgb, var(--muted) 80%, transparent)" }}>
                      L&apos;aperçu affiche la version enregistrée. Clique sur ⟳ après un enregistrement.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {toast && <div className="toast" role="status">{toast}</div>}
      </div>
    </div>
  );
}
