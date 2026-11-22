"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Lightbox from "./Lightbox";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function CardSpot({ children, className = "" }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--cx", `${e.clientX - rect.left}px`);
    node.style.setProperty("--cy", `${e.clientY - rect.top}px`);
  };
  return (
    <article ref={ref} onMouseMove={onMove} className={`card ${className}`} data-cursor>
      <div className="card-spot" aria-hidden="true" />
      {children}
    </article>
  );
}

function Media({ block }) {
  if (!block.image) {
    return (
      <div className="card-media">
        <div className="img-skeleton">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <circle cx="9" cy="10" r="1.8" />
            <path d="M21 16l-5-5-6 7" />
          </svg>
        </div>
      </div>
    );
  }
  return (
    <div className="card-media">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={block.image} alt={block.title || ""} loading="lazy" />
    </div>
  );
}

function BlockContent({ block }) {
  const Wrapper = block.link ? "a" : "div";
  return (
    <Wrapper
      {...(block.link
        ? { href: block.link, target: block.link.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" }
        : {})}
      className="block p-6"
      data-cursor
      data-cursor-label={block.link ? "Ouvrir" : undefined}
    >
      {block.title && <h4 className="display text-[17px] font-semibold tracking-tight">{block.title}</h4>}
      {block.text && (
        <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
          {block.text}
        </p>
      )}
      {block.link && (
        <span
          className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium"
          style={{ color: "var(--accent)" }}
        >
          Voir
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </span>
      )}
    </Wrapper>
  );
}

function BlocksSection({ section }) {
  const cols =
    section.columns === 1
      ? "grid-cols-1"
      : section.columns === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : section.columns === 4
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  if (!section.blocks.length) {
    return (
      <p className="py-10 text-center text-[13.5px]" style={{ color: "var(--muted)" }}>
        Aucun bloc pour le moment — ajoute-les depuis le Studio.
      </p>
    );
  }

  return (
    <div className={`stagger grid gap-5 ${cols}`}>
      {section.blocks.map((b) => (
        <CardSpot key={b.id}>
          <Media block={b} />
          <BlockContent block={b} />
        </CardSpot>
      ))}
    </div>
  );
}

function GallerySection({ section }) {
  const [open, setOpen] = useState(null);
  const images = section.blocks.filter((b) => b.image);

  if (!images.length) {
    return (
      <p className="py-10 text-center text-[13.5px]" style={{ color: "var(--muted)" }}>
        Galerie vide — ajoute des images depuis le Studio.
      </p>
    );
  }

  return (
    <>
      <div className="gallery-grid stagger">
        {images.map((b, i) => (
          <figure
            key={b.id}
            className="gallery-item"
            onClick={() => setOpen(i)}
            data-cursor
            data-cursor-label="Agrandir"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setOpen(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.image} alt={b.title || ""} loading="lazy" />
            {b.title && <figcaption>{b.title}</figcaption>}
          </figure>
        ))}
      </div>
      {open !== null && (
        <Lightbox
          items={images}
          index={open}
          onClose={() => setOpen(null)}
          onIndex={setOpen}
        />
      )}
    </>
  );
}

function TextSection({ section }) {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {section.blocks.map((b) => (
        <p key={b.id} className="text-[15px] leading-[1.85]" style={{ color: "var(--muted)" }}>
          {b.text || b.title}
        </p>
      ))}
    </div>
  );
}

function TimelineSection({ section }) {
  return (
    <div className="mx-auto max-w-2xl">
      {section.blocks.map((b) => (
        <div key={b.id} className="tl-item">
          <span className="tl-dot" aria-hidden="true" />
          <p className="text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            {b.title}
          </p>
          <h4 className="display mt-1.5 text-[17px]">{b.text}</h4>
          {b.image && (
            <div className="mt-3 overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.image} alt="" className="h-full w-full object-cover" loading="lazy" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function LinksSection({ section }) {
  const cols = section.columns >= 2 ? "sm:grid-cols-2" : "";
  return (
    <div className={`grid gap-3 ${cols}`}>
      {section.blocks.map((b) => {
        const Wrapper = b.link ? "a" : "div";
        return (
          <Wrapper
            key={b.id}
            {...(b.link
              ? { href: b.link, target: b.link.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" }
              : {})}
            className="link-row"
            data-cursor
            data-cursor-label={b.link ? "Aller" : undefined}
          >
            <span
              className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl text-[15px]"
              style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
            >
              {b.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={b.image} alt="" className="h-full w-full object-cover" />
              ) : (
                (b.title || "→").slice(0, 2)
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-[13.5px] font-semibold">{b.title}</span>
              <span className="block truncate text-[12.5px]" style={{ color: "var(--muted)" }}>
                {b.text}
              </span>
            </span>
            {b.link && (
              <svg
                className="link-arrow"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ color: "var(--muted)" }}
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            )}
          </Wrapper>
        );
      })}
    </div>
  );
}

const RENDERERS = {
  blocks: BlocksSection,
  gallery: GallerySection,
  text: TextSection,
  timeline: TimelineSection,
  links: LinksSection,
};

export default function Tabs({ sections, config }) {
  const [index, setIndex] = useState(0);
  const barRef = useRef(null);
  const btnRefs = useRef([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const safeIndex = Math.min(index, Math.max(0, sections.length - 1));
  const current = sections[safeIndex];

  useIso(() => {
    const btn = btnRefs.current[safeIndex];
    const bar = barRef.current;
    if (!btn || !bar) return;
    const measure = () => {
      setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(bar);
    return () => ro.disconnect();
  }, [safeIndex, sections.length]);

  if (!sections.length) return null;

  const Body = RENDERERS[current?.type] || BlocksSection;

  return (
    <div>
      <div className="mb-9 flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow mb-3">
            <span className="h-px w-7" style={{ background: "var(--accent)" }} />
            Explorer
          </p>
          <h2 className="display text-[clamp(1.9rem,4.2vw,2.9rem)]">{config.title}</h2>
          {config.subtitle && (
            <p className="mt-2.5 max-w-lg text-[14px]" style={{ color: "var(--muted)" }}>
              {config.subtitle}
            </p>
          )}
        </div>
        <span className="text-[11.5px] uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
          {String(safeIndex + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mb-10 overflow-x-auto pb-1">
        <div className="tabs-bar" ref={barRef} role="tablist" aria-label="Onglets du site">
          <span
            className="tab-indicator"
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.ready ? 1 : 0,
            }}
            aria-hidden="true"
          />
          {sections.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={i === safeIndex}
              className="tab-btn"
              data-active={i === safeIndex}
              onClick={() => setIndex(i)}
              data-cursor
            >
              {s.icon && <span className="tab-icon">{s.icon}</span>}
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div
        key={current.id}
        id={`panel-${current.id}`}
        role="tabpanel"
        aria-label={current.label}
        className="tab-panel"
      >
        <section id={current.id} className="scroll-mt-28">
          {(current.title || current.subtitle) && current.type !== "gallery" && (
            <div className="mb-7">
              {current.title && <h3 className="display text-[clamp(1.35rem,2.6vw,1.8rem)]">{current.title}</h3>}
              {current.subtitle && (
                <p className="mt-2 text-[13.5px]" style={{ color: "var(--muted)" }}>
                  {current.subtitle}
                </p>
              )}
            </div>
          )}
          <Body section={current} />
        </section>
      </div>
    </div>
  );
}
