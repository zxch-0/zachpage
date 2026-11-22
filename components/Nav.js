"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Nav({ nav, discordConfigured = false, isOwner = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = (nav.links || [])
      .map((l) => (l.target || "").replace(/^#/, ""))
      .filter(Boolean);
    if (!ids.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [nav.links]);

  const logo = (
    <span className="flex items-center gap-2">
      {nav.logoImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={nav.logoImage} alt="" className="h-7 w-7 rounded-lg object-cover" />
      ) : (
        <span
          className="grid h-7 w-7 place-items-center rounded-lg text-[13px] font-bold text-white"
          style={{ background: "var(--grad)" }}
        >
          {(nav.logoText || "Z").slice(0, 1).toUpperCase()}
        </span>
      )}
      <span className="display text-[16px] font-semibold tracking-tight">{nav.logoText}</span>
    </span>
  );

  return (
    <header className="nav-shell" data-scrolled={scrolled}>
      <div className="nav-inner">
        <a href="#hero" data-cursor data-cursor-label="Top" className="shrink-0">
          {logo}
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {(nav.links || []).map((l, i) => (
            <a
              key={`${l.label}-${i}`}
              href={l.target || "#"}
              className="nav-link"
              data-active={active && (l.target || "").replace(/^#/, "") === active}
              data-cursor
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isOwner && (
            <Link href="/admin" className="btn btn-primary hidden !px-4 !py-2 !text-[12.5px] sm:inline-flex">
              Studio
            </Link>
          )}
          {nav.showDiscord && (
            <a
              href={discordConfigured ? (isOwner ? "/admin" : "/api/auth/discord?next=/admin") : "/login"}
              className="btn btn-ghost nav-secret !px-4 !py-2 !text-[12.5px]"
              data-cursor
              data-cursor-label={isOwner ? "Studio" : "Connexion"}
              title="Connexion propriétaire"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.3.7a14.6 14.6 0 0 0-6.2 0L8.6 3a19.8 19.8 0 0 0-4.9 1.5C.9 8.9.1 13.3.4 17.6a19.9 19.9 0 0 0 6 3l.7-1.2c-.8-.3-1.6-.7-2.3-1.2l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4c-.7.5-1.5.9-2.3 1.2l.7 1.2a19.9 19.9 0 0 0 6-3c.4-5-.9-9.4-3.6-13.2ZM8.5 15c-1 0-1.9-.9-1.9-2s.8-2 1.9-2 1.9.9 1.9 2-.8 2-1.9 2Zm7 0c-1 0-1.9-.9-1.9-2s.8-2 1.9-2 1.9.9 1.9 2-.8 2-1.9 2Z" />
              </svg>
              {isOwner ? "Studio" : "Connexion"}
            </a>
          )}
          <button
            type="button"
            className="icon-btn md:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-inner mt-2 !rounded-3xl md:hidden" style={{ background: "color-mix(in srgb, var(--surface) 94%, transparent)", borderColor: "color-mix(in srgb, var(--text) 12%, transparent)" }}>
          <div className="flex w-full flex-col gap-1">
            {(nav.links || []).map((l, i) => (
              <a
                key={`m-${l.label}-${i}`}
                href={l.target || "#"}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            {isOwner && (
              <Link href="/admin" className="nav-link" onClick={() => setOpen(false)}>
                Studio
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
