"use client";
import { useState } from "react";

export default function CopyButton({ text, label = "Copy email" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-4 rounded-full border border-line px-4 py-1.5 text-xs text-muted transition hover:border-brand-2 hover:text-brand-2"
    >
      {done ? "Copied!" : label}
    </button>
  );
}