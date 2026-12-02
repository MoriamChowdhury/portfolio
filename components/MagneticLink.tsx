"use client";
import { useRef, type AnchorHTMLAttributes } from "react";

export default function MagneticLink({ children, style, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      {...props}
      onMouseMove={(e) => {
        const el = ref.current!;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
      }}
      onMouseLeave={() => (ref.current!.style.transform = "")}
      style={{ display: "inline-block", transition: "transform .2s", ...style }}
    >
      {children}
    </a>
  );
}