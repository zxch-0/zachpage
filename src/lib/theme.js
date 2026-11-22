import { fontById } from "./content";

/** Variables CSS générées à partir du thème enregistré. */
export function themeCssVars(theme) {
  const font = fontById(theme.font);
  return {
    "--accent": theme.accent,
    "--accent-2": theme.accent2,
    "--bg": theme.background,
    "--surface": theme.surface,
    "--text": theme.text,
    "--muted": theme.muted,
    "--radius": `${theme.radius}px`,
    "--glass": String(theme.glass),
    "--glow": String(theme.glow),
    "--noise": String(theme.noise),
    "--angle": `${theme.gradientAngle}deg`,
    "--font-sans": font.family,
    "--font-display": font.display,
    "--cursor-color": theme.cursorColor || theme.accent,
  };
}

export function fontHref(theme) {
  const font = fontById(theme.font);
  return `https://fonts.googleapis.com/css2?family=${font.google}&display=swap`;
}

/** true si le fond est clair (pour adapter les ombres). */
export function isLightTheme(theme) {
  const hex = String(theme.background || "#000000").replace("#", "");
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return Number.isFinite(lum) ? lum > 0.45 : false;
}
