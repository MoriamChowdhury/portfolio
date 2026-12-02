"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Fixed full-screen 3D background. Falls back to a CSS glow if WebGL is unavailable.
export default function BackgroundScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 760;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true });
    } catch {
      setFallback(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 6;
    const group = new THREE.Group();
    scene.add(group);

    // main breathing sphere
    const geo = new THREE.IcosahedronGeometry(1.7, mobile ? 2 : 3);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const base = (pos.array as Float32Array).slice();
    group.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.35 })));
    group.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x8b5cf6, size: 0.03 })));
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 1), new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.5 }));
    group.add(core);

    // orbiting shapes
    const orbiters = [new THREE.OctahedronGeometry(0.28), new THREE.TorusGeometry(0.26, 0.07, 10, 24), new THREE.BoxGeometry(0.38, 0.38, 0.38)].map((g, i) => {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: i % 2 ? 0x8b5cf6 : 0x22d3ee, wireframe: true }));
      m.userData = { r: 2.8 + i * 0.35, s: 0.5 + i * 0.2, p: i * 2.1 };
      group.add(m);
      return m;
    });

    // stars
    const N = mobile ? 600 : 1600;
    const sp = new Float32Array(N * 3).map(() => (Math.random() - 0.5) * 40);
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xaab4ff, size: 0.04, transparent: true, opacity: 0.7 }));
    scene.add(stars);

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    resize();

    let mx = 0, my = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);

    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      const t = clock.getElapsedTime();
      const sc = Math.min(window.scrollY / window.innerHeight, 1.6);
      if (!reduce) {
        for (let i = 0; i < pos.count; i++) {
          const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
          const k = 1 + 0.1 * Math.sin(t * 1.3 + x * 2.4 + y * 1.9) + 0.06 * Math.sin(t * 0.9 + z * 3);
          pos.setXYZ(i, x * k, y * k, z * k);
        }
        pos.needsUpdate = true;
      }
      const wide = window.innerWidth > 900;
      canvas.style.opacity = String(wide ? 1 : Math.max(0.12, 1 - sc * 1.3));
      const targetX = wide ? (sc < 1 ? 1.9 - sc * 1.9 : -1.8 * Math.min(sc - 1, 0.6)) : 0;
      group.position.x += (targetX - group.position.x) * 0.06;
      group.position.y += ((wide ? 0 : 1.3) - sc * 0.6 - group.position.y) * 0.06;
      const s = (wide ? 1 : 0.7) * (1 - Math.min(sc, 1.4) * 0.35);
      group.scale.setScalar(group.scale.x + (s - group.scale.x) * 0.06);
      group.rotation.y += ((reduce ? 0 : t * 0.12) + mx * 0.9 - group.rotation.y) * 0.05;
      group.rotation.x += (my * 0.6 - group.rotation.x) * 0.05;
      core.rotation.y = -t * 0.4;
      core.rotation.x = t * 0.25;
      orbiters.forEach((m) => {
        const d = m.userData, a = t * d.s + d.p;
        m.position.set(Math.cos(a) * d.r, Math.sin(a * 0.7) * 1.2, Math.sin(a) * d.r);
        m.rotation.x = t;
        m.rotation.y = t * 0.8;
      });
      stars.rotation.y = t * 0.01 + sc * 0.15;
      stars.rotation.x = sc * 0.1;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      geo.dispose(); sg.dispose(); renderer.dispose();
    };
  }, []);

  return fallback ? (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ background: "radial-gradient(38% 38% at 72% 34%,rgba(139,92,246,.38),transparent 70%),radial-gradient(34% 34% at 24% 68%,rgba(34,211,238,.26),transparent 70%)" }}
    />
  ) : (
    <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
  );
}