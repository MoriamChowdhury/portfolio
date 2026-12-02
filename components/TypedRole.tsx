"use client";
import { useEffect, useState } from "react";

const ROLES = [
  ["Full-Stack Developer", "#22d3ee"],
  ["Problem Solver", "#a78bfa"],
  ["Next.js Builder", "#f472b6"],
  ["Space Enthusiast", "#fbbf24"],
] as const;

export default function TypedRole() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = ROLES[i][0];
    let t: number;
    if (!del && n < word.length) t = window.setTimeout(() => setN(n + 1), 70);
    else if (!del) t = window.setTimeout(() => setDel(true), 1400);
    else if (n > 0) t = window.setTimeout(() => setN(n - 1), 35);
    else t = window.setTimeout(() => { setDel(false); setI((i + 1) % ROLES.length); }, 300);
    return () => clearTimeout(t);
  }, [i, n, del]);

  const [word, color] = ROLES[i];
  return (
    <span style={{ color, borderRight: `2px solid ${color}`, paddingRight: 4, animation: "blink 1s steps(1) infinite" }}>
      {word.slice(0, n)}
    </span>
  );
}