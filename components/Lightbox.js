"use client";

import { useCallback, useEffect } from "react";

export default function Lightbox({ items, index, onClose, onIndex }) {
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [next, prev, onClose]);

  const item = items[index];
  if (!item) return null;

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label="Image agrandie">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image} alt={item.title || ""} onClick={(e) => e.stopPropagation()} />
      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lb-btn"
            style={{ left: "2vw" }}
            aria-label="Image précédente"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="lb-btn"
            style={{ right: "2vw" }}
            aria-label="Image suivante"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </>
      )}
      <button
        type="button"
        className="lb-btn"
        style={{ right: "2vw", top: "24px", transform: "none" }}
        aria-label="Fermer"
        onClick={onClose}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
