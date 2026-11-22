export default function Footer({ footer, nav }) {
  const year = new Date().getFullYear();
  const text = (footer.text || "").replace("{year}", String(year));

  return (
    <footer className="relative z-[2] border-t" style={{ borderColor: "color-mix(in srgb, var(--text) 8%, transparent)" }}>
      <div className="section-shell flex flex-col items-center gap-3 py-9 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-[12.5px]" style={{ color: "var(--muted)" }}>
          {text}
        </p>
        <div className="flex items-center gap-4 text-[12px]" style={{ color: "var(--muted)" }}>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
            {nav.logoText}
          </span>
          <a href="#hero" className="transition-colors hover:text-[color:var(--text)]">
            Haut de page ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
