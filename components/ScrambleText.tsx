"use client";
import { useEffect, useState } from "react";

const CH = "!<>-_\\/[]{}=+*^?#01";

export default function ScrambleText({ text, duration = 1000 }: { text: string; duration?: number }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setOut(text.split("").map((c, i) => (c === " " || i < p * text.length ? c : CH[Math.floor(Math.random() * CH.length)])).join(""));
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [text, duration]);
  return <>{out}</>;
}