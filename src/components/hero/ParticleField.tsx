"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight concrete-aggregate particle backdrop (Canvas 2D).
 *
 * Performance guards, per the audit's performance strategy:
 * - Device pixel ratio capped at 2 to bound fill cost on high-DPI screens.
 * - Particle count scales down on smaller viewports.
 * - Animation pauses when the canvas leaves the viewport (IntersectionObserver).
 * - Fully skipped for users who prefer reduced motion (renders a static frame).
 * - Cleans up rAF + observers + resize listener on unmount.
 */
export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const context = canvasEl.getContext("2d");
    if (!context) return;
    const canvas = canvasEl;
    const ctx = context;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const accent =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--concrete-400")
        .trim() || "#918e84";

    let width = 0;
    let height = 0;
    let dpr = 1;
    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number };
    let particles: P[] = [];
    let raf = 0;
    let running = false;

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Particle count scales with area, capped for mobile.
      const target = Math.min(Math.round((width * height) / 14000), 90);
      particles = Array.from({ length: target }, () => spawn());
    }

    function spawn(): P {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.6,
        vx: (Math.random() - 0.5) * 0.18,
        vy: Math.random() * 0.22 + 0.05,
        a: Math.random() * 0.4 + 0.1,
      };
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y - p.r > height) {
          p.y = -p.r;
          p.x = Math.random() * width;
        }
        if (p.x < -p.r) p.x = width + p.r;
        if (p.x > width + p.r) p.x = -p.r;

        ctx.globalAlpha = p.a;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function loop() {
      draw();
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running || prefersReduced) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    resize();
    draw(); // static first frame (also the reduced-motion end state)

    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    observer.observe(canvas);

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ display: "block" }}
    />
  );
}
