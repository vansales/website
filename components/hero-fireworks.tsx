"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#fcd34d", "#ffffff", "#fb923c", "#7dd3fc", "#f9a8d4", "#fde68a"];
const SHOW_MS = 14000; // launches stop after this, then the banner stays still

type Rocket = { x: number; y: number; vy: number; top: number; color: string; size: number };
type Spark = { x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; decay: number; color: string; w: number };

/** New Year night sky with a short fireworks show, behind the hero content. */
export function HeroFireworks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0, h = 0, raf = 0, last = 0, elapsed = 0, next = 300;
    let rockets: Rocket[] = [];
    let sparks: Spark[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const small = w < 640;
    const viewH = Math.min(h, window.innerHeight);
    const launch = () => {
      const top = viewH * (0.08 + Math.random() * 0.34);
      const from = viewH;
      rockets.push({
        x: w * (0.06 + Math.random() * 0.88), y: from, top, vy: -(from - top) / 42,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: (small ? 2 : 2.9) + Math.random() * (small ? 1 : 1.7),
      });
    };
    const explode = (r: Rocket) => {
      const n = small ? 44 : 76;
      const second = COLORS[Math.floor(Math.random() * COLORS.length)];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.08;
        const v = r.size * (i % 3 === 0 ? 0.55 : 0.9 + Math.random() * 0.2);
        sparks.push({
          x: r.x, y: r.y, px: r.x, py: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1,
          decay: 0.009 + Math.random() * 0.006, color: i % 3 === 0 ? second : r.color, w: small ? 1.5 : 2,
        });
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(last ? now - last : 16, 40);
      const k = dt / 16.7;
      last = now;
      elapsed += dt;
      if (elapsed < SHOW_MS && elapsed > next) {
        launch();
        if (Math.random() < 0.35) launch();
        next = elapsed + 380 + Math.random() * 520;
      }

      // Fade the previous frame to leave trails while keeping the canvas transparent.
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = Math.min(0.13 * k, 1);
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      rockets = rockets.filter((r) => {
        const y0 = r.y;
        r.y += r.vy * k;
        ctx.globalAlpha = 0.8;
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.x, y0);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        if (r.y > r.top) return true;
        explode(r);
        return false;
      });
      sparks = sparks.filter((s) => {
        s.px = s.x;
        s.py = s.y;
        s.vx *= Math.pow(0.982, k);
        s.vy = s.vy * Math.pow(0.982, k) + 0.018 * k;
        s.x += s.vx * k;
        s.y += s.vy * k;
        s.life -= s.decay * k;
        if (s.life <= 0) return false;
        ctx.globalAlpha = s.life;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.w;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        return true;
      });

      if (elapsed < SHOW_MS + 5000) raf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-[#071a3d] via-[#0d3a75] to-[#1765B3]" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
