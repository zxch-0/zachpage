"use client";

import { useEffect, useRef } from "react";

/**
 * Curseur personnalisé : point, anneau magnétique, traînée ou halo.
 * Se désactive automatiquement sur les écrans tactiles.
 */
export default function CursorFX({ style = "ring" }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const haloRef = useRef(null);
  const trailRef = useRef([]);

  useEffect(() => {
    if (style === "off") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    document.body.dataset.customCursor = "true";

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: target.x, y: target.y };
    const halo = { x: target.x, y: target.y };
    const trail = Array.from({ length: 8 }, () => ({ x: target.x, y: target.y }));
    let hover = false;
    let down = false;
    let raf = 0;
    let label = "";

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;

      const el = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      const nextLabel = el?.getAttribute("data-cursor-label") || "";
      const isHover = Boolean(el) && el.getAttribute("data-cursor") !== "default";
      if (isHover !== hover) {
        hover = isHover;
        if (ringRef.current) ringRef.current.dataset.hover = String(hover);
      }
      if (nextLabel !== label) {
        label = nextLabel;
        if (labelRef.current) labelRef.current.textContent = label;
      }
      if (labelRef.current) {
        labelRef.current.style.opacity = label ? "1" : "0";
      }
    };

    const onDown = () => {
      down = true;
      if (ringRef.current) ringRef.current.dataset.down = "true";
    };
    const onUp = () => {
      down = false;
      if (ringRef.current) ringRef.current.dataset.down = "false";
    };
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (haloRef.current) haloRef.current.style.opacity = "0";
    };
    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";
      if (haloRef.current) haloRef.current.style.opacity = "";
    };

    const loop = () => {
      ring.x += (target.x - ring.x) * 0.16;
      ring.y += (target.y - ring.y) * 0.16;
      halo.x += (target.x - halo.x) * 0.07;
      halo.y += (target.y - halo.y) * 0.07;

      for (let i = trail.length - 1; i > 0; i--) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.34;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.34;
      }
      trail[0].x += (target.x - trail[0].x) * 0.35;
      trail[0].y += (target.y - trail[0].y) * 0.35;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -190%)`;
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${halo.x}px, ${halo.y}px, 0)`;
      }
      trail.forEach((p, i) => {
        const node = trailRef.current[i];
        if (node) {
          node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scale(${1 - i * 0.09})`;
          node.style.opacity = String(0.6 - i * 0.06);
        }
      });

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      delete document.body.dataset.customCursor;
    };
  }, [style]);

  if (style === "off") return null;

  return (
    <>
      {(style === "ring" || style === "dot") && (
        <>
          <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
          <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
          <div ref={labelRef} className="cursor-label" style={{ opacity: 0 }} aria-hidden="true" />
        </>
      )}
      {style === "dot" && (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                trailRef.current[i] = el;
              }}
              className="cursor-trail"
              aria-hidden="true"
            />
          ))}
        </>
      )}
      {style === "glow" && (
        <>
          <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
          <div ref={haloRef} className="cursor-halo" aria-hidden="true" />
        </>
      )}
    </>
  );
}
