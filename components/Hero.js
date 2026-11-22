"use client";

import { useEffect, useRef } from "react";

function ParallaxPortrait({ image, alt }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      const rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / window.innerWidth;
      const dy = (e.clientY - cy) / window.innerHeight;
      node.style.setProperty("--tilt-x", String(dx * 9));
      node.style.setProperty("--tilt-y", String(-dy * 9));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
      <div className="portrait-frame spin-slow" style={{ animationDuration: "60s" }} aria-hidden="true" />
      <div ref={ref} className="hero-portrait" data-cursor data-cursor-label="Bonjour">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={alt || ""} />
        ) : (
          <div className="grid h-full w-full place-items-center p-8 text-center">
            <div>
              <div
                className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl text-2xl"
                style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
              >
                ✦
              </div>
              <p className="text-[12.5px]" style={{ color: "var(--muted)" }}>
                Ajoute ton portrait depuis le Studio
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="hero-badge-float float-slow" style={{ right: "-14px", top: "18%" }}>
        <div className="flex items-center gap-2">
          <span className="live-dot" />
          <span style={{ color: "var(--text)" }}>En ligne</span>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ hero }) {
  const centered = hero.layout === "center";

  return (
    <section id="hero" className="hero-wrap">
      <div className="section-shell w-full">
        <div
          className={`grid items-center gap-12 lg:gap-16 ${
            centered ? "grid-cols-1 text-center" : "lg:grid-cols-[1.15fr_0.85fr]"
          }`}
        >
          <div className={centered ? "mx-auto max-w-3xl" : ""}>
            {hero.badge && (
              <div className="hero-line" style={{ "--delay": "80ms" }}>
                <span className="inline-block">
                  <span className="pill">
                    <span className="live-dot" />
                    {hero.badge}
                  </span>
                </span>
              </div>
            )}

            <h1
              className={`display mt-6 text-[clamp(2.6rem,7.4vw,5.4rem)] ${centered ? "" : ""}`}
            >
              <span className="hero-line" style={{ "--delay": "170ms" }}>
                <span>{hero.title}</span>
              </span>
              <span className="hero-line" style={{ "--delay": "290ms" }}>
                <span className="grad-text">{hero.titleAccent}</span>
              </span>
            </h1>

            <div className="hero-line" style={{ "--delay": "420ms" }}>
              <span
                className={`mt-7 block max-w-[58ch] text-[15px] leading-relaxed sm:text-base ${
                  centered ? "mx-auto" : ""
                }`}
                style={{ color: "var(--muted)" }}
              >
                {hero.subtitle}
              </span>
            </div>

            <div
              className={`mt-9 flex flex-wrap items-center gap-3 ${centered ? "justify-center" : ""}`}
              style={{ animation: "panelIn 900ms cubic-bezier(0.16,1,0.3,1) 520ms both" }}
            >
              {hero.primary?.label && (
                <a href={hero.primary.href || "#"} className="btn btn-primary" data-cursor data-cursor-label="Go">
                  {hero.primary.label}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              )}
              {hero.secondary?.label && (
                <a href={hero.secondary.href || "#"} className="btn btn-ghost" data-cursor>
                  {hero.secondary.label}
                </a>
              )}
            </div>

            {hero.stats?.length > 0 && (
              <dl
                className={`mt-12 flex flex-wrap gap-x-10 gap-y-6 ${
                  centered ? "justify-center" : ""
                }`}
                style={{ animation: "panelIn 900ms cubic-bezier(0.16,1,0.3,1) 620ms both" }}
              >
                {hero.stats.map((s, i) => (
                  <div key={i}>
                    <dt className="display text-[26px] grad-text">{s.value}</dt>
                    <dd className="mt-1 text-[11.5px] uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {!centered && (
            <div style={{ animation: "panelIn 1200ms cubic-bezier(0.16,1,0.3,1) 300ms both" }}>
              <ParallaxPortrait image={hero.image} alt={hero.imageAlt} />
            </div>
          )}

          {centered && hero.image && (
            <div className="mx-auto mt-4 w-full max-w-md">
              <ParallaxPortrait image={hero.image} alt={hero.imageAlt} />
            </div>
          )}
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span className="line" />
        scroll
      </div>
    </section>
  );
}
