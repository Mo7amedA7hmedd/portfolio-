"use client";

import { useEffect, useRef } from "react";

interface SignalRainCanvasProps {
  className?: string;
  density?: number;
}

export function SignalRainCanvas({
  className = "",
  density = 36,
}: SignalRainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    const drops = Array.from({ length: density }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 18 + Math.random() * 44,
      speed: 1.2 + Math.random() * 2.4,
      opacity: 0.12 + Math.random() * 0.35,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const drop of drops) {
        const grad = ctx.createLinearGradient(
          drop.x,
          drop.y,
          drop.x,
          drop.y + drop.len
        );
        grad.addColorStop(0, "rgba(223, 51, 40, 0)");
        grad.addColorStop(1, `rgba(223, 51, 40, ${drop.opacity})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.len);
        ctx.stroke();

        ctx.fillStyle = `rgba(223, 51, 40, ${drop.opacity + 0.25})`;
        ctx.beginPath();
        ctx.arc(drop.x, drop.y + drop.len, 1.5, 0, Math.PI * 2);
        ctx.fill();

        drop.y += drop.speed;
        if (drop.y > height + drop.len) {
          drop.y = -drop.len;
          drop.x = Math.random() * width;
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
