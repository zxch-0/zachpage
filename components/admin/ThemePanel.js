"use client";

import { CURSOR_STYLES, FONT_PRESETS } from "@/src/lib/content";
import { Card, Color, Field, Slider, Segmented, Toggle } from "./ui";

const PRESETS = [
  {
    id: "violet",
    label: "Violet néon",
    theme: { accent: "#7C5CFF", accent2: "#22D3EE", background: "#07070D", surface: "#0D0D16", text: "#F5F5FA", muted: "#9C9CAF" },
  },
  {
    id: "sunset",
    label: "Coucher de soleil",
    theme: { accent: "#FB7185", accent2: "#FBBF24", background: "#0C0709", surface: "#170D12", text: "#FFF5F7", muted: "#B59AA3" },
  },
  {
    id: "forest",
    label: "Forêt",
    theme: { accent: "#34D399", accent2: "#A3E635", background: "#050B09", surface: "#0B1512", text: "#F2FBF7", muted: "#90ADA2" },
  },
  {
    id: "ice",
    label: "Glacé",
    theme: { accent: "#38BDF8", accent2: "#A78BFA", background: "#06090F", surface: "#0C1220", text: "#F3F7FF", muted: "#93A2BD" },
  },
  {
    id: "lumiere",
    label: "Clair & doux",
    theme: { accent: "#6D28D9", accent2: "#0EA5E9", background: "#F6F5FB", surface: "#FFFFFF", text: "#17141F", muted: "#6B6880" },
  },
  {
    id: "mono",
    label: "Monochrome",
    theme: { accent: "#E5E7EB", accent2: "#9CA3AF", background: "#08080A", surface: "#111114", text: "#FAFAFA", muted: "#9A9AA2" },
  },
];

export default function ThemePanel({ theme, setTheme }) {
  const patch = (p) => setTheme({ ...theme, ...p });

  return (
    <div className="space-y-4">
      <Card title="Palettes express" subtitle="Un clic pour changer toute l'identité visuelle.">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => patch(p.theme)}
              className="group overflow-hidden rounded-xl border p-2 text-left transition-all hover:-translate-y-0.5"
              style={{ borderColor: "color-mix(in srgb, var(--text) 12%, transparent)" }}
            >
              <span className="mb-2 flex h-9 items-center gap-1 overflow-hidden rounded-lg">
                <span className="h-full flex-1" style={{ background: p.theme.background }} />
                <span className="h-full flex-1" style={{ background: p.theme.accent }} />
                <span className="h-full flex-1" style={{ background: p.theme.accent2 }} />
                <span className="h-full flex-1" style={{ background: p.theme.surface }} />
              </span>
              <span className="text-[11.5px]" style={{ color: "var(--muted)" }}>
                {p.label}
              </span>
            </button>
          ))}
        </div>
      </Card>

      <Card title="Couleurs" subtitle="Les couleurs d'accent pilotent les dégradés, halos et boutons.">
        <div className="grid grid-cols-2 gap-4">
          <Color label="Accent 1" value={theme.accent} onChange={(v) => patch({ accent: v })} />
          <Color label="Accent 2" value={theme.accent2} onChange={(v) => patch({ accent2: v })} />
          <Color label="Fond" value={theme.background} onChange={(v) => patch({ background: v })} />
          <Color label="Surfaces" value={theme.surface} onChange={(v) => patch({ surface: v })} />
          <Color label="Texte" value={theme.text} onChange={(v) => patch({ text: v })} />
          <Color label="Texte secondaire" value={theme.muted} onChange={(v) => patch({ muted: v })} />
        </div>
      </Card>

      <Card title="Typographie">
        <Field label="Police du site">
          <select
            className="input"
            value={theme.font}
            onChange={(e) => patch({ font: e.target.value })}
          >
            {FONT_PRESETS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </Field>
      </Card>

      <Card title="Curseur & animations" subtitle="Les effets sont désactivés sur mobile et si l'utilisateur préfère réduire les animations.">
        <div className="space-y-4">
          <Segmented
            label="Style de curseur"
            value={theme.cursor}
            options={CURSOR_STYLES}
            onChange={(v) => patch({ cursor: v })}
          />
          <Color
            label="Couleur du curseur (vide = accent)"
            value={theme.cursorColor || theme.accent}
            onChange={(v) => patch({ cursorColor: v })}
          />
          <div className="flex gap-2">
            <button type="button" className="chip" onClick={() => patch({ cursorColor: "" })}>
              Suivre l&apos;accent
            </button>
          </div>
          <Toggle label="Aurores animées en fond" checked={theme.aurora} onChange={(v) => patch({ aurora: v })} />
          <Toggle label="Grain / texture" checked={theme.grain} onChange={(v) => patch({ grain: v })} />
          <Slider label="Intensité du grain" value={theme.noise} onChange={(v) => patch({ noise: v })} />
          <Slider label="Intensité du halo" value={theme.glow} onChange={(v) => patch({ glow: v })} />
        </div>
      </Card>

      <Card title="Formes & matière">
        <div className="space-y-4">
          <Slider label="Arrondi des blocs" value={theme.radius} min={0} max={48} step={1} onChange={(v) => patch({ radius: v })} suffix="px" />
          <Slider label="Transparence des surfaces (verre)" value={theme.glass} onChange={(v) => patch({ glass: v })} />
          <Slider label="Angle du dégradé" value={theme.gradientAngle} min={0} max={360} step={1} onChange={(v) => patch({ gradientAngle: v })} suffix="°" />
        </div>
      </Card>
    </div>
  );
}
