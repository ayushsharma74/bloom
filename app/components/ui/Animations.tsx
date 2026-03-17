import React, { useEffect, useRef } from "react";
import type { FlowerSlot } from "../types";
import { rnd } from "../utils";

export const PetalRain: React.FC<{ flowers: FlowerSlot[]; active: boolean }> = ({
  flowers,
  active,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const petals = useRef<
    Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      rot: number;
      vrot: number;
      color: string;
      opacity: number;
      wobble: number;
    }>
  >([]);

  useEffect(() => {
    if (!active) {
      petals.current = [];
      return;
    }
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const palette = flowers.map((f) => f.color);

    for (let i = 0; i < 50; i++) {
      petals.current.push({
        x: rnd(0, canvas.width),
        y: rnd(0, canvas.height * 0.5),
        vx: rnd(-1.2, 1.2),
        vy: rnd(1.2, 2.8),
        r: rnd(6, 16),
        rot: rnd(0, 360),
        vrot: rnd(-3, 3),
        color: palette[Math.floor(Math.random() * palette.length)],
        opacity: rnd(0.5, 0.95),
        wobble: rnd(0, Math.PI * 2),
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (Math.random() < 0.25) {
        petals.current.push({
          x: rnd(0, canvas.width),
          y: -20,
          vx: rnd(-1.2, 1.2),
          vy: rnd(1.2, 2.8),
          r: rnd(6, 16),
          rot: rnd(0, 360),
          vrot: rnd(-3, 3),
          color: palette[Math.floor(Math.random() * palette.length)],
          opacity: rnd(0.5, 0.95),
          wobble: rnd(0, Math.PI * 2),
        });
      }
      petals.current = petals.current.filter((p) => p.y < canvas.height + 60);
      petals.current.forEach((p) => {
        p.wobble += 0.04;
        p.x += p.vx + Math.sin(p.wobble) * 0.8;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-p.r * 0.6, -p.r * 0.5, -p.r * 0.6, -p.r * 1.8, 0, -p.r * 2);
        ctx.bezierCurveTo(p.r * 0.6, -p.r * 1.8, p.r * 0.6, -p.r * 0.5, 0, 0);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [active, flowers]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 200,
      }}
    />
  );
};

export const ConfettiBurst: React.FC<{ active: boolean; origin?: { x: number; y: number } }> = ({
  active,
}) => {
  if (!active) return null;
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${rnd(10, 90)}%`,
    top: `${rnd(-10, 20)}%`,
    color: ["#e8476a", "#f472b6", "#fbbf24", "#a855f7", "#34d399", "#60a5fa", "#fb923c"][
      Math.floor(Math.random() * 7)
    ],
    size: rnd(6, 14),
    delay: rnd(0, 1.2),
    duration: rnd(2, 4),
    rotation: rnd(0, 360),
    shape: Math.random() > 0.5 ? "circle" : "rect",
  }));
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 300,
      }}
    >
      {pieces.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: p.left,
            top: p.top,
            width: p.shape === "circle" ? p.size : p.size * 0.7,
            height: p.shape === "circle" ? p.size : p.size * 1.4,
            borderRadius: p.shape === "circle" ? "50%" : "2px",
            background: p.color,
            animation: `confettiFall ${p.duration}s ease-in ${p.delay}s forwards`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export const HeartsBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const items = ["💕", "🌸", "✨", "💖", "🌺", "💗", "⭐", "🌷", "💝", "🎀", "🌹", "💓"];
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 250,
      }}
    >
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: `${rnd(5, 95)}%`,
            top: `${rnd(10, 80)}%`,
            fontSize: `${rnd(16, 32)}px`,
            animation: `heartFloat ${rnd(1.5, 3)}s ease-out ${rnd(0, 1.5)}s forwards`,
            opacity: 0,
            display: "inline-block",
          }}
        >
          {items[Math.floor(Math.random() * items.length)]}
        </span>
      ))}
    </div>
  );
};

export const SparkleStars: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 150,
      }}
    >
      {Array.from({ length: 30 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${rnd(0, 100)}%`,
            top: `${rnd(0, 100)}%`,
            width: rnd(4, 10),
            height: rnd(4, 10),
            background: `hsl(${rnd(300, 360)},80%,70%)`,
            borderRadius: "50%",
            animation: `sparkle ${rnd(0.6, 1.2)}s ease-in-out ${rnd(0, 2)}s infinite`,
            boxShadow: `0 0 ${rnd(4, 12)}px currentColor`,
          }}
        />
      ))}
    </div>
  );
};
