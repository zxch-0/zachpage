"use client";

import { useEffect, useRef } from "react";

/** Révèle un élément à son entrée dans le viewport. */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  blur = false,
  as: Tag = "div",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset.visible = "true";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.visible = "true";
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${blur ? "reveal-blur" : ""} ${className}`}
      style={{ "--delay": `${delay}ms` }}
      data-visible="false"
      {...rest}
    >
      {children}
    </Tag>
  );
}
