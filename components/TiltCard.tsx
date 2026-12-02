"use client";
import { useRef, type ReactNode } from "react";

export default function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg) translateZ(6px)`;
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={() => (ref.current!.style.transform = "")}
      className={`transition-transform duration-150 ease-out ${className}`}
    >
      {children}
    </div>
  );
}