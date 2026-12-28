"use client";

import { useEffect, useRef } from "react";

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }

    function drawAurora() {
      time += 0.003;
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      const w = canvas!.width;
      const h = canvas!.height;

      // Multiple aurora layers
      const layers = [
        { color: "rgba(139, 92, 246, 0.08)", yBase: 0.3, amplitude: 80, frequency: 0.003, speed: 1 },
        { color: "rgba(6, 182, 212, 0.06)", yBase: 0.4, amplitude: 60, frequency: 0.004, speed: 0.7 },
        { color: "rgba(236, 72, 153, 0.05)", yBase: 0.5, amplitude: 100, frequency: 0.002, speed: 1.3 },
        { color: "rgba(16, 185, 129, 0.04)", yBase: 0.35, amplitude: 70, frequency: 0.005, speed: 0.5 },
      ];

      for (const layer of layers) {
        ctx!.beginPath();
        ctx!.moveTo(0, h);

        for (let x = 0; x <= w; x += 2) {
          const y =
            h * layer.yBase +
            Math.sin(x * layer.frequency + time * layer.speed) * layer.amplitude +
            Math.sin(x * layer.frequency * 2 + time * layer.speed * 0.5) * layer.amplitude * 0.5 +
            Math.cos(x * layer.frequency * 0.5 + time * layer.speed * 1.5) * layer.amplitude * 0.3;

          ctx!.lineTo(x, y);
        }

        ctx!.lineTo(w, h);
        ctx!.closePath();

        const gradient = ctx!.createLinearGradient(0, h * layer.yBase - layer.amplitude, 0, h);
        gradient.addColorStop(0, layer.color);
        gradient.addColorStop(0.5, layer.color.replace(/[\d.]+\)$/, "0.02)"));
        gradient.addColorStop(1, "transparent");

        ctx!.fillStyle = gradient;
        ctx!.fill();
      }

      animationRef.current = requestAnimationFrame(drawAurora);
    }

    resize();
    drawAurora();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
