"use client";

import { SECTION_TYPES, newId } from "@/src/lib/content";
import { Area, Card, Field, IconBtn, Icons, Segmented, Text, Toggle } from "./ui";
import ImageField from "./ImageField";

export function HeaderPanel({ content, patch }) {
  const { nav, hero, seo, footer } = content;
  const setNav = (p) => patch({ nav: { ...nav, ...p } });
  const setHero = (p) => patch({ hero: { ...hero, ...p } });
  const setSeo = (p) => patch({ seo: { ...seo, ...p } });
  const setFooter = (p) => patch({ footer: { ...footer, ...p } });

  const setLink = (i, p) => {
    const links = nav.links.map((l, j) => (j === i ? { ...l, ...p } : l));
    setNav({ links });
  };

  return (
    <div className="space-y-4">
      <Card title="Barre de navigation">
        <div className="grid gap-4 sm:grid-cols-2">
          <Text label="Nom / logo texte" value={nav.logoText} onChange={(v) => setNav({ logoText: v })} maxLength={24} />
          <ImageField label="Logo image (optionnel)" value={nav.logoImage} onChange={(v) => setNav({ logoImage: v })} aspect="1 / 1" />
        </div>
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="field-label !mb-0">Liens du menu</span>
            <button
              type="button"
              className="chip"
              onClick={() => setNav({ links: [...nav.links, { label: "Nouveau", target: "#sections" }] })}
            >
              {Icons.plus} Ajouter
            </button>
          </div>
          {nav.links.map((l, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-end gap-2">
              <Text label={i === 0 ? "Libellé" : undefined} value={l.label} onChange={(v) => setLink(i, { label: v })} maxLength={30} />
              <Text label={i === 0 ? "Cible (#ancre)" : undefined} value={l.target} onChange={(v) => setLink(i, { target: v })} />
              <IconBtn
                danger
                label="Supprimer le lien"
                onClick={() => setNav({ links: nav.links.filter((_, j) => j !== i) })}
              >
                {Icons.trash}
              </IconBtn>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Toggle label="Afficher le bouton de connexion Discord" checked={nav.showDiscord} onChange={(v) => setNav({ showDiscord: v })} />
        </div>
      </Card>

      <Card title="Section d'accueil (héros)">
        <div className="space-y-4">
          <Text label="Badge / disponibilité" value={hero.badge} onChange={(v) => setHero({ badge: v })} maxLength={90} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Text label="Titre" value={hero.title} onChange={(v) => setHero({ title: v })} maxLength={90} />
            <Text label="Titre en dégradé" value={hero.titleAccent} onChange={(v) => setHero({ titleAccent: v })} maxLength={60} />
          </div>
          <Area label="Sous-titre / présentation" value={hero.subtitle} onChange={(v) => setHero({ subtitle: v })} rows={4} maxLength={600} />
          <Segmented
            label="Disposition"
            value={hero.layout}
            options={[
              { id: "split", label: "Image à droite" },
              { id: "center", label: "Centré" },
            ]}
            onChange={(v) => setHero({ layout: v })}
          />
          <ImageField label="Portrait / image principale" value={hero.image} onChange={(v) => setHero({ image: v })} aspect="4 / 5" />
          <Text label="Texte alternatif de l'image" value={hero.imageAlt} onChange={(v) => setHero({ imageAlt: v })} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Text label="Bouton principal — texte" value={hero.primary.label} onChange={(v) => setHero({ primary: { ...hero.primary, label: v } })} />
            <Text label="Bouton principal — lien" value={hero.primary.href} onChange={(v) => setHero({ primary: { ...hero.primary, href: v } })} />
            <Text label="Bouton secondaire — texte" value={hero.secondary.label} onChange={(v) => setHero({ secondary: { ...hero.secondary, label: v } })} />
            <Text label="Bouton secondaire — lien" value={hero.secondary.href} onChange={(v) => setHero({ secondary: { ...hero.secondary, href: v } })} />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="field-label !mb-0">Chiffres clés</span>
              <button
                type="button"
                className="chip"
                disabled={hero.stats.length >= 4}
                onClick={() => setHero({ stats: [...hero.stats, { value: "10", label: "nouvelle stat" }] })}
              >
                {Icons.plus} Ajouter
              </button>
            </div>
            {hero.stats.map((s, i) => (
              <div key={i} className="grid grid-cols-[90px_1fr_auto] items-end gap-2">
                <Text label={i === 0 ? "Valeur" : undefined} value={s.value} onChange={(v) => setHero({ stats: hero.stats.map((x, j) => (j === i ? { ...x, value: v } : x)) })} />
                <Text label={i === 0 ? "Légende" : undefined} value={s.label} onChange={(v) => setHero({ stats: hero.stats.map((x, j) => (j === i ? { ...x, label: v } : x)) })} />
                <IconBtn danger label="Supprimer" onClick={() => setHero({ stats: hero.stats.filter((_, j) => j !== i) })}>
                  {Icons.trash}
                </IconBtn>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card title="Référencement & pied de page">
        <div className="space-y-4">
          <Text label="Titre SEO" value={seo.title} onChange={(v) => setSeo({ title: v })} maxLength={90} />
          <Area label="Description SEO" value={seo.description} onChange={(v) => setSeo({ description: v })} rows={2} maxLength={300} />
          <Text label="Pied de page ({year} = année)" value={footer.text} onChange={(v) => setFooter({ text: v })} maxLength={200} />
        </div>
      </Card>
    </div>
  );
}

function BlockEditor({ block, onChange, onRemove, move }) {
  return (
    <div className="rounded-xl border p-3.5" style={{ borderColor: "color-mix(in srgb, var(--text) 10%, transparent)" }}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
          {block.title ? block.title.slice(0, 28) : "Bloc sans titre"}
        </span>
        <div className="flex gap-1.5">
          {move}
          <IconBtn danger label="Supprimer le bloc" onClick={onRemove}>
            {Icons.trash}
          </IconBtn>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
        <ImageField label="Image" value={block.image} onChange={(v) => onChange({ image: v })} aspect="4 / 3" />
        <div className="space-y-3">
          <Text label="Titre" value={block.title} onChange={(v) => onChange({ title: v })} maxLength={120} />
          <Area label="Texte" value={block.text} onChange={(v) => onChange({ text: v })} rows={3} maxLength={900} />
          <Text label="Lien (optionnel)" value={block.link} onChange={(v) => onChange({ link: v })} placeholder="https://…" />
        </div>
      </div>
    </div>
  );
}

export function TabsPanel({ content, patch }) {
  const { tabs, sections } = content;

  const setTabs = (p) => patch({ tabs: { ...tabs, ...p } });
  const setSections = (next) => patch({ sections: next });

  const updateSection = (i, p) =>
    setSections(sections.map((s, j) => (j === i ? { ...s, ...p } : s)));

  const moveSection = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= sections.length) return;
    const next = [...sections];
    [next[i], next[j]] = [next[j], next[i]];
    setSections(next);
  };

  const addSection = () => {
    const n = sections.length + 1;
    setSections([
      ...sections,
      {
        id: newId("s"),
        label: `Onglet ${n}`,
        icon: "✦",
        type: "blocks",
        title: `Onglet ${n}`,
        subtitle: "",
        columns: 3,
        blocks: [{ id: newId("b"), image: "", title: "Nouveau bloc", text: "", link: "" }],
      },
    ]);
  };

  return (
    <div className="space-y-4">
      <Card
        title="Onglets"
        subtitle="Chaque onglet s'affiche dans la barre de navigation du site."
        right={
          <button type="button" className="chip" onClick={addSection}>
            {Icons.plus} Nouvel onglet
          </button>
        }
      >
        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <Text label="Titre du bloc onglets" value={tabs.title} onChange={(v) => setTabs({ title: v })} maxLength={90} />
          <Text label="Sous-titre" value={tabs.subtitle} onChange={(v) => setTabs({ subtitle: v })} />
        </div>

        <div className="space-y-4">
          {sections.map((s, i) => (
            <div key={s.id} className="rounded-2xl border p-4" style={{ borderColor: "color-mix(in srgb, var(--accent) 22%, transparent)", background: "color-mix(in srgb, var(--accent) 5%, transparent)" }}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10.5px] font-mono" style={{ color: "var(--muted)" }}>
                    #{i + 1}
                  </span>
                  <span className="display text-[14px] font-semibold">{s.label}</span>
                </div>
                <div className="flex gap-1.5">
                  <IconBtn label="Monter" onClick={() => moveSection(i, -1)} disabled={i === 0}>
                    {Icons.up}
                  </IconBtn>
                  <IconBtn label="Descendre" onClick={() => moveSection(i, 1)} disabled={i === sections.length - 1}>
                    {Icons.down}
                  </IconBtn>
                  <IconBtn danger label="Supprimer l'onglet" onClick={() => setSections(sections.filter((_, j) => j !== i))}>
                    {Icons.trash}
                  </IconBtn>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <Text label="Nom de l'onglet" value={s.label} onChange={(v) => updateSection(i, { label: v })} maxLength={60} />
                <Text label="Icône (emoji)" value={s.icon} onChange={(v) => updateSection(i, { icon: v })} maxLength={4} />
                <Field label="Type de contenu">
                  <select className="input" value={s.type} onChange={(e) => updateSection(i, { type: e.target.value })}>
                    {SECTION_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Text label="Titre interne" value={s.title} onChange={(v) => updateSection(i, { title: v })} maxLength={140} />
                <Text label="Sous-titre interne" value={s.subtitle} onChange={(v) => updateSection(i, { subtitle: v })} maxLength={300} />
                <Field label="Colonnes">
                  <select className="input" value={s.columns} onChange={(e) => updateSection(i, { columns: Number(e.target.value) })}>
                    <option value={1}>1 colonne</option>
                    <option value={2}>2 colonnes</option>
                    <option value={3}>3 colonnes</option>
                    <option value={4}>4 colonnes</option>
                  </select>
                </Field>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="field-label !mb-0">
                  Blocs ({s.blocks.length})
                </span>
                <button
                  type="button"
                  className="chip"
                  onClick={() =>
                    updateSection(i, {
                      blocks: [...s.blocks, { id: newId("b"), image: "", title: "Nouveau bloc", text: "", link: "" }],
                    })
                  }
                >
                  {Icons.plus} Ajouter un bloc
                </button>
              </div>

              <div className="mt-3 space-y-3">
                {s.blocks.map((b, bi) => (
                  <BlockEditor
                    key={b.id}
                    block={b}
                    onChange={(p) => updateSection(i, { blocks: s.blocks.map((x, k) => (k === bi ? { ...x, ...p } : x)) })}
                    onRemove={() => updateSection(i, { blocks: s.blocks.filter((_, k) => k !== bi) })}
                    move={
                      <>
                        <IconBtn
                          label="Monter le bloc"
                          disabled={bi === 0}
                          onClick={() => {
                            const next = [...s.blocks];
                            [next[bi - 1], next[bi]] = [next[bi], next[bi - 1]];
                            updateSection(i, { blocks: next });
                          }}
                        >
                          {Icons.up}
                        </IconBtn>
                        <IconBtn
                          label="Descendre le bloc"
                          disabled={bi === s.blocks.length - 1}
                          onClick={() => {
                            const next = [...s.blocks];
                            [next[bi + 1], next[bi]] = [next[bi], next[bi + 1]];
                            updateSection(i, { blocks: next });
                          }}
                        >
                          {Icons.down}
                        </IconBtn>
                      </>
                    }
                  />
                ))}
                {!s.blocks.length && (
                  <p className="py-2 text-[12px]" style={{ color: "var(--muted)" }}>
                    Aucun bloc dans cet onglet.
                  </p>
                )}
              </div>
            </div>
          ))}
          {!sections.length && (
            <p className="py-4 text-[12.5px]" style={{ color: "var(--muted)" }}>
              Aucun onglet. Clique sur « Nouvel onglet » pour commencer.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
