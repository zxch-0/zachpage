/**
 * Modèle de contenu du site + valeurs par défaut.
 * Tout est stocké en JSON dans la table SiteContent.
 */

export const CONTENT_VERSION = 1;

export const FONT_PRESETS = [
  { id: "inter", label: "Inter — neutre & moderne", family: "'Inter', system-ui, sans-serif", display: "'Inter', system-ui, sans-serif", google: "Inter:wght@300;400;500;600;700;800" },
  { id: "space", label: "Space Grotesk — tech", family: "'Space Grotesk', system-ui, sans-serif", display: "'Space Grotesk', system-ui, sans-serif", google: "Space+Grotesk:wght@300;400;500;600;700" },
  { id: "outfit", label: "Outfit — géométrique", family: "'Outfit', system-ui, sans-serif", display: "'Outfit', system-ui, sans-serif", google: "Outfit:wght@200;300;400;500;600;700;800" },
  { id: "sora", label: "Sora — éditorial", family: "'Sora', system-ui, sans-serif", display: "'Sora', system-ui, sans-serif", google: "Sora:wght@200;300;400;500;600;700;800" },
  { id: "playfair", label: "Playfair + Inter — luxe", family: "'Inter', system-ui, sans-serif", display: "'Playfair Display', Georgia, serif", google: "Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600" },
  { id: "mono", label: "JetBrains Mono — code", family: "'JetBrains Mono', ui-monospace, monospace", display: "'JetBrains Mono', ui-monospace, monospace", google: "JetBrains+Mono:wght@300;400;500;600;700" },
];

export const CURSOR_STYLES = [
  { id: "ring", label: "Anneau magnétique" },
  { id: "dot", label: "Point + traînée" },
  { id: "glow", label: "Halo lumineux" },
  { id: "off", label: "Désactivé" },
];

export const SECTION_TYPES = [
  { id: "blocks", label: "Blocs avec images", description: "Grille de cartes : image, titre, texte, lien." },
  { id: "gallery", label: "Galerie", description: "Mur d'images avec lightbox." },
  { id: "text", label: "Texte libre", description: "Paragraphes de présentation." },
  { id: "timeline", label: "Parcours", description: "Étapes datées." },
  { id: "links", label: "Liens", description: "Liste de liens / réseaux." },
];

let counter = 0;
export function newId(prefix = "s") {
  counter = (counter + 1) % 1000;
  return `${prefix}_${Date.now().toString(36)}${counter.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export const DEFAULT_CONTENT = {
  version: CONTENT_VERSION,
  theme: {
    accent: "#7C5CFF",
    accent2: "#22D3EE",
    background: "#07070D",
    surface: "#0D0D16",
    text: "#F5F5FA",
    muted: "#9C9CAF",
    radius: 22,
    glass: 0.55,
    glow: 0.55,
    grain: true,
    noise: 0.35,
    font: "space",
    cursor: "ring",
    cursorColor: "", // vide = couleur d'accent
    gradientAngle: 135,
    aurora: true,
  },
  nav: {
    logoText: "zach",
    logoImage: "",
    showDiscord: true,
    links: [
      { label: "Accueil", target: "hero" },
    ],
  },
  hero: {
    badge: "Disponible pour de nouveaux projets",
    title: "Salut, moi c'est",
    titleAccent: "Zach",
    subtitle:
      "Créateur, développeur et touche-à-tout numérique. Je conçois des interfaces qui bougent, des outils qui servent, et des projets qui laissent une trace.",
    image: "",
    imageAlt: "Portrait",
    layout: "split",
    primary: { label: "Découvrir mon univers", href: "#sections" },
    secondary: { label: "Me contacter", href: "#contact" },
    stats: [
      { value: "5+", label: "années de création" },
      { value: "40", label: "projets livrés" },
      { value: "∞", label: "curiosité" },
    ],
  },
  tabs: {
    mode: "tabs",
    title: "Mon univers",
    subtitle: "Quelques onglets pour faire le tour.",
  },
  sections: [
    {
      id: "s_about",
      label: "À propos",
      icon: "✦",
      type: "blocks",
      title: "Qui je suis",
      subtitle: "Un profil hybride, entre design et technique.",
      columns: 2,
      blocks: [
        {
          id: "b_1",
          image: "",
          title: "Design & direction artistique",
          text: "Identités visuelles, maquettes, design systems. J'aime les interfaces qui ont du caractère et qui restent lisibles.",
          link: "",
        },
        {
          id: "b_2",
          image: "",
          title: "Développement",
          text: "Sites performants, animations fluides, intégrations propres. Du prototype à la mise en production.",
          link: "",
        },
      ],
    },
    {
      id: "s_projects",
      label: "Projets",
      icon: "◆",
      type: "blocks",
      title: "Projets sélectionnés",
      subtitle: "Une sélection de réalisations récentes.",
      columns: 3,
      blocks: [
        { id: "b_p1", image: "", title: "Nova", text: "Plateforme de suivi créatif, interface sombre et temps réel.", link: "" },
        { id: "b_p2", image: "", title: "Atlas", text: "Carte interactive pour explorer une ville autrement.", link: "" },
        { id: "b_p3", image: "", title: "Bloom", text: "E-commerce d'artisanat local avec animations sur mesure.", link: "" },
      ],
    },
    {
      id: "s_gallery",
      label: "Galerie",
      icon: "❖",
      type: "gallery",
      title: "Galerie",
      subtitle: "Images, captures, expérimentations.",
      columns: 3,
      blocks: [
        { id: "g_1", image: "", title: "", text: "", link: "" },
        { id: "g_2", image: "", title: "", text: "", link: "" },
        { id: "g_3", image: "", title: "", text: "", link: "" },
      ],
    },
    {
      id: "s_contact",
      label: "Contact",
      icon: "→",
      type: "links",
      title: "Discutons",
      subtitle: "Le plus rapide, c'est Discord.",
      columns: 2,
      blocks: [
        { id: "l_1", image: "", title: "Discord", text: "zach", link: "" },
        { id: "l_2", image: "", title: "Email", text: "hello@example.com", link: "mailto:hello@example.com" },
      ],
    },
  ],
  footer: {
    text: "© {year} Zach — fait avec beaucoup de café.",
    showAdminHint: true,
  },
  seo: {
    title: "Zach — créateur & développeur",
    description: "Portfolio personnel : design, développement, expérimentations numériques.",
  },
};

/* ------------------------------------------------------------------ */
/* Utilitaires                                                         */
/* ------------------------------------------------------------------ */

const str = (v, max = 2000, fallback = "") =>
  typeof v === "string" ? v.slice(0, max) : fallback;

export function safeUrl(url, fallback = "") {
  const value = str(url, 2000).trim();
  if (!value) return fallback;
  if (
    value.startsWith("/") ||
    value.startsWith("#") ||
    /^https?:\/\//i.test(value) ||
    /^mailto:/i.test(value) ||
    /^tel:/i.test(value)
  ) {
    return value;
  }
  return fallback;
}

const hex = (v, fallback) => {
  const value = str(v, 32).trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : fallback;
};

const num = (v, min, max, fallback) => {
  const n = typeof v === "number" ? v : parseFloat(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
};

const bool = (v, fallback) => (typeof v === "boolean" ? v : fallback);

function sanitizeBlock(b = {}) {
  return {
    id: str(b.id, 60) || newId("b"),
    image: safeUrl(b.image),
    title: str(b.title, 120),
    text: str(b.text, 900),
    link: safeUrl(b.link),
  };
}

function sanitizeSection(s = {}) {
  const type = SECTION_TYPES.some((t) => t.id === s.type) ? s.type : "blocks";
  return {
    id: str(s.id, 60) || newId("s"),
    label: str(s.label, 60) || "Onglet",
    icon: str(s.icon, 8),
    type,
    title: str(s.title, 140),
    subtitle: str(s.subtitle, 300),
    columns: Math.round(num(s.columns, 1, 4, 3)),
    blocks: Array.isArray(s.blocks) ? s.blocks.slice(0, 60).map(sanitizeBlock) : [],
  };
}

/** Nettoie et complète un contenu reçu (API, JSON, base). */
export function sanitizeContent(input) {
  const d = DEFAULT_CONTENT;
  const c = input && typeof input === "object" ? input : {};
  const t = c.theme && typeof c.theme === "object" ? c.theme : {};
  const nav = c.nav && typeof c.nav === "object" ? c.nav : {};
  const hero = c.hero && typeof c.hero === "object" ? c.hero : {};
  const tabs = c.tabs && typeof c.tabs === "object" ? c.tabs : {};
  const footer = c.footer && typeof c.footer === "object" ? c.footer : {};
  const seo = c.seo && typeof c.seo === "object" ? c.seo : {};

  const fonts = FONT_PRESETS.map((f) => f.id);
  const cursors = CURSOR_STYLES.map((s) => s.id);

  return {
    version: CONTENT_VERSION,
    theme: {
      accent: hex(t.accent, d.theme.accent),
      accent2: hex(t.accent2, d.theme.accent2),
      background: hex(t.background, d.theme.background),
      surface: hex(t.surface, d.theme.surface),
      text: hex(t.text, d.theme.text),
      muted: hex(t.muted, d.theme.muted),
      radius: Math.round(num(t.radius, 0, 48, d.theme.radius)),
      glass: num(t.glass, 0, 1, d.theme.glass),
      glow: num(t.glow, 0, 1, d.theme.glow),
      grain: bool(t.grain, d.theme.grain),
      noise: num(t.noise, 0, 1, d.theme.noise),
      font: fonts.includes(t.font) ? t.font : d.theme.font,
      cursor: cursors.includes(t.cursor) ? t.cursor : d.theme.cursor,
      cursorColor: t.cursorColor ? hex(t.cursorColor, "") : "",
      gradientAngle: Math.round(num(t.gradientAngle, 0, 360, d.theme.gradientAngle)),
      aurora: bool(t.aurora, d.theme.aurora),
    },
    nav: {
      logoText: str(nav.logoText, 24, d.nav.logoText),
      logoImage: safeUrl(nav.logoImage),
      showDiscord: bool(nav.showDiscord, d.nav.showDiscord),
      links: Array.isArray(nav.links)
        ? nav.links.slice(0, 8).map((l = {}) => ({
            label: str(l.label, 30),
            target: safeUrl(l.target, "#"),
          }))
        : d.nav.links,
    },
    hero: {
      badge: str(hero.badge, 90),
      title: str(hero.title, 90, d.hero.title),
      titleAccent: str(hero.titleAccent, 60, d.hero.titleAccent),
      subtitle: str(hero.subtitle, 600),
      image: safeUrl(hero.image),
      imageAlt: str(hero.imageAlt, 120),
      layout: hero.layout === "center" ? "center" : "split",
      primary: {
        label: str(hero.primary?.label, 40, d.hero.primary.label),
        href: safeUrl(hero.primary?.href, d.hero.primary.href),
      },
      secondary: {
        label: str(hero.secondary?.label, 40, d.hero.secondary.label),
        href: safeUrl(hero.secondary?.href, d.hero.secondary.href),
      },
      stats: Array.isArray(hero.stats)
        ? hero.stats.slice(0, 4).map((s = {}) => ({
            value: str(s.value, 12),
            label: str(s.label, 40),
          }))
        : d.hero.stats,
    },
    tabs: {
      mode: tabs.mode === "scroll" ? "scroll" : "tabs",
      title: str(tabs.title, 90, d.tabs.title),
      subtitle: str(tabs.subtitle, 200, d.tabs.subtitle),
    },
    sections: Array.isArray(c.sections)
      ? c.sections.slice(0, 20).map(sanitizeSection)
      : d.sections,
    footer: {
      text: str(footer.text, 200, d.footer.text),
      showAdminHint: bool(footer.showAdminHint, d.footer.showAdminHint),
    },
    seo: {
      title: str(seo.title, 90, d.seo.title),
      description: str(seo.description, 300, d.seo.description),
    },
  };
}

export function fontById(id) {
  return FONT_PRESETS.find((f) => f.id === id) || FONT_PRESETS[0];
}
