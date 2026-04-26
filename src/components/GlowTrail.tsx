"use client";

import { useEffect, useRef } from "react";

const COUNT = 8;

interface Particle {
  x: number;
  y: number;
}

export default function GlowTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const canvas = canvasRef.current!;
    const ctx    = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const mouse: Particle = { x: -400, y: -400 };
    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: -400,
      y: -400,
    }));

    let active = false;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      active = true;
    };
    document.addEventListener("mousemove", onMove, { passive: true });

    let raf = 0;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (active) {
        // Update chain: each particle chases the one before it
        // particle[0] chases mouse, particle[i] chases particle[i-1]
        for (let i = 0; i < COUNT; i++) {
          const target = i === 0 ? mouse : particles[i - 1];
          // Lag increases down the chain
          const speed = 0.40 - i * 0.038;
          particles[i].x += (target.x - particles[i].x) * speed;
          particles[i].y += (target.y - particles[i].y) * speed;
        }

        // Draw back-to-front so head is on top
        for (let i = COUNT - 1; i >= 0; i--) {
          const { x, y } = particles[i];
          const t       = 1 - i / COUNT;        // 1 at head, ~0 at tail
          const radius  = 1.5 + t * 3.5;        // 5px head → 1.5px tail
          const alpha   = t * 0.55;

          // Core dot
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0,180,255,${alpha})`;
          ctx.fill();

          // Outer glow halo
          const haloR = radius * 5;
          const grad  = ctx.createRadialGradient(x, y, 0, x, y, haloR);
          grad.addColorStop(0, `rgba(0,180,255,${alpha * 0.35})`);
          grad.addColorStop(1, "rgba(0,180,255,0)");
          ctx.beginPath();
          ctx.arc(x, y, haloR, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position:      "fixed",
        inset:         0,
        pointerEvents: "none",
        zIndex:        99995,
      }}
    />
  );
}
