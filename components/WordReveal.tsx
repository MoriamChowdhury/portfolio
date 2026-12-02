"use client";
import { useEffect, useRef } from "react";

export default function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    const update = () => {
      const r = el.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, (window.innerHeight * 0.85 - r.top) / r.height));
      const n = Math.round(k * spans.length);
      spans.forEach((s, i) => (s.style.opacity = i < n ? "1" : "0.3"));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w style={{ opacity: 0.3, transition: "opacity .3s" }}>{w} </span>
      ))}
    </p>
  );
}