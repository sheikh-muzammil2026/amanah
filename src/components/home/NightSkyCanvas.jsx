"use client";

import { useEffect, useRef } from "react";

export default function NightSkyCanvas({ density = 72 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let stars = [];
    let shooter = null;
    let nextShootAt = performance.now() + 2600;

    const initStars = () => {
      const count = Math.max(
        28,
        Math.min(density, Math.floor((width * height) / 14000)),
      );
      stars = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.45,
        gold: idx % 3 === 0,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0012 + Math.random() * 0.0022,
        baseAlpha: 0.25 + Math.random() * 0.55,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(now * s.speed + s.phase);
        const alpha = Math.min(0.95, s.baseAlpha * twinkle);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(230, 201, 127, ${alpha.toFixed(3)})`
          : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        if (!shooter && now >= nextShootAt) {
          shooter = {
            x: width * (0.25 + Math.random() * 0.65),
            y: height * (0.06 + Math.random() * 0.28),
            vx: -(4.2 + Math.random() * 2.4),
            vy: 2.1 + Math.random() * 1.4,
            life: 0,
            maxLife: 34,
          };
          nextShootAt = now + 4500 + Math.random() * 5500;
        }

        if (shooter) {
          shooter.x += shooter.vx;
          shooter.y += shooter.vy;
          shooter.life += 1;
          const progress = shooter.life / shooter.maxLife;
          const alpha = Math.sin(progress * Math.PI) * 0.85;
          const tailX = shooter.x - shooter.vx * 12;
          const tailY = shooter.y - shooter.vy * 12;

          const grad = ctx.createLinearGradient(
            shooter.x,
            shooter.y,
            tailX,
            tailY,
          );
          grad.addColorStop(0, `rgba(255, 231, 166, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(230, 201, 127, ${(alpha * 0.45).toFixed(3)})`);
          grad.addColorStop(1, "rgba(230, 201, 127, 0)");

          ctx.beginPath();
          ctx.moveTo(shooter.x, shooter.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          if (shooter.life >= shooter.maxLife) {
            shooter = null;
          }
        }

        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame(performance.now());

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resize();
            if (prefersReducedMotion) drawFrame(performance.now());
          })
        : null;

    if (observer && canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    window.addEventListener("resize", resize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="as-sky"
    />
  );
}
