import { useEffect, useRef } from "react";
import type { Experience } from "@/data/catalog";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function hero(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, shirt: string, pants: string) {
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(x, y + s * 1.15, s * 0.7, s * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = pants;
  ctx.fillRect(x - s * 0.34, y + s * 0.42, s * 0.28, s * 0.7);
  ctx.fillRect(x + s * 0.06, y + s * 0.42, s * 0.28, s * 0.7);
  ctx.fillStyle = shirt;
  ctx.fillRect(x - s * 0.46, y - s * 0.15, s * 0.92, s * 0.7);
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.fillRect(x - s * 0.46, y - s * 0.15, s * 0.18, s * 0.7);
  ctx.fillStyle = shirt;
  ctx.fillRect(x - s * 0.72, y - s * 0.08, s * 0.26, s * 0.5);
  ctx.fillRect(x + s * 0.46, y - s * 0.08, s * 0.26, s * 0.5);
  ctx.fillStyle = "#f6d7b8";
  ctx.fillRect(x - s * 0.38, y - s * 0.95, s * 0.76, s * 0.76);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(x - s * 0.38, y - s * 1.02, s * 0.76, s * 0.22);
  ctx.fillRect(x - s * 0.2, y - s * 0.62, s * 0.1, s * 0.12);
  ctx.fillRect(x + s * 0.1, y - s * 0.62, s * 0.1, s * 0.12);
  ctx.fillStyle = "#fff";
  ctx.fillRect(x - s * 0.18, y - s * 0.64, s * 0.04, s * 0.04);
  ctx.fillRect(x + s * 0.12, y - s * 0.64, s * 0.04, s * 0.04);
  ctx.fillStyle = "#fb7185";
  ctx.fillRect(x - s * 0.12, y - s * 0.38, s * 0.24, s * 0.06);
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, art: Experience["art"], seed: number) {
  const shirts = ["#2563eb", "#db2777", "#059669", "#d97706", "#7c3aed", "#0891b2"];
  const shirt = shirts[seed % shirts.length];
  const sky = ctx.createLinearGradient(0, 0, w, h);
  const palettes: Record<Experience["art"], [string, string, string]> = {
    sky: ["#38bdf8", "#bae6fd", "#e0f2fe"],
    gems: ["#312e81", "#7c3aed", "#22d3ee"],
    haunt: ["#1e1b4b", "#4c1d95", "#111827"],
    island: ["#0284c7", "#38bdf8", "#fde68a"],
    cafe: ["#fb923c", "#fdba74", "#fff7ed"],
    woods: ["#022c22", "#14532d", "#052e16"],
    tower: ["#60a5fa", "#f9a8d4", "#fef3c7"],
    pets: ["#86efac", "#fde68a", "#fbcfe8"],
  };
  const [a, b, c] = palettes[art];
  sky.addColorStop(0, a);
  sky.addColorStop(0.55, b);
  sky.addColorStop(1, c);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.arc(w * 0.82, h * 0.18, Math.min(w, h) * 0.16, 0, Math.PI * 2);
  ctx.fill();

  if (art === "sky" || art === "tower") {
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    for (const [cx, cy, rx] of [
      [0.18, 0.22, 0.12],
      [0.42, 0.16, 0.1],
      [0.7, 0.28, 0.14],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(w * cx, h * cy, w * rx, h * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const ground = ctx.createLinearGradient(0, h * 0.62, 0, h);
  ground.addColorStop(0, art === "haunt" || art === "woods" ? "#14532d" : "#22c55e");
  ground.addColorStop(1, art === "island" ? "#38bdf8" : "#166534");
  ctx.fillStyle = ground;
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  if (art === "sky") {
    const plats = ["#4ade80", "#22d3ee", "#f472b6", "#facc15"];
    plats.forEach((color, i) => {
      ctx.fillStyle = color;
      roundRect(ctx, w * (0.08 + i * 0.22), h * (0.74 - i * 0.12), w * 0.2, h * 0.08, 8);
      ctx.fill();
    });
    hero(ctx, w * 0.34, h * 0.4, Math.min(w, h) * 0.16, shirt, "#1e293b");
  } else if (art === "gems") {
    ["#22d3ee", "#e879f9", "#facc15", "#34d399"].forEach((color, i) => {
      ctx.save();
      ctx.translate(w * (0.28 + (i % 2) * 0.28), h * (0.34 + Math.floor(i / 2) * 0.18));
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = color;
      ctx.fillRect(-18, -18, 36, 36);
      ctx.restore();
    });
    hero(ctx, w * 0.62, h * 0.42, Math.min(w, h) * 0.16, shirt, "#1e293b");
  } else if (art === "haunt") {
    ctx.fillStyle = "#111827";
    ctx.fillRect(w * 0.34, h * 0.28, w * 0.34, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(w * 0.3, h * 0.32);
    ctx.lineTo(w * 0.51, h * 0.08);
    ctx.lineTo(w * 0.72, h * 0.32);
    ctx.fill();
    ctx.fillStyle = "#fde68a";
    ctx.fillRect(w * 0.4, h * 0.42, w * 0.06, h * 0.1);
    ctx.fillRect(w * 0.54, h * 0.42, w * 0.06, h * 0.1);
    hero(ctx, w * 0.22, h * 0.46, Math.min(w, h) * 0.15, "#111827", "#334155");
  } else if (art === "island") {
    ctx.fillStyle = "#0ea5e9";
    ctx.fillRect(0, h * 0.62, w, h);
    ctx.fillStyle = "#fde68a";
    ctx.beginPath();
    ctx.ellipse(w * 0.48, h * 0.78, w * 0.36, h * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#166534";
    ctx.fillRect(w * 0.28, h * 0.4, w * 0.025, h * 0.28);
    ctx.beginPath();
    ctx.ellipse(w * 0.32, h * 0.38, w * 0.1, h * 0.08, -0.5, 0, Math.PI * 2);
    ctx.fill();
    hero(ctx, w * 0.58, h * 0.46, Math.min(w, h) * 0.15, "#f97316", "#1e3a8a");
  } else if (art === "cafe") {
    ctx.fillStyle = "#fff7ed";
    roundRect(ctx, w * 0.12, h * 0.28, w * 0.34, h * 0.28, 10);
    ctx.fill();
    ctx.fillStyle = "#fb7185";
    ctx.fillRect(w * 0.18, h * 0.36, w * 0.08, h * 0.08);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(w * 0.3, h * 0.34, w * 0.1, h * 0.1);
    hero(ctx, w * 0.68, h * 0.4, Math.min(w, h) * 0.16, shirt, "#44403c");
  } else if (art === "woods") {
    ctx.fillStyle = "#064e3b";
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(w * (0.08 + i * 0.22), h * 0.78);
      ctx.lineTo(w * (0.18 + i * 0.22), h * 0.16);
      ctx.lineTo(w * (0.28 + i * 0.22), h * 0.78);
      ctx.fill();
    }
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.74, Math.min(w, h) * 0.06, 0, Math.PI * 2);
    ctx.fill();
    hero(ctx, w * 0.62, h * 0.46, Math.min(w, h) * 0.14, "#166534", "#1c1917");
  } else if (art === "tower") {
    ["#fff", "#f472b6", "#38bdf8", "#fbbf24", "#4ade80"].forEach((color, i) => {
      ctx.fillStyle = color;
      roundRect(ctx, w * (0.28 + i * 0.03), h * (0.72 - i * 0.1), w * (0.46 - i * 0.04), h * 0.08, 6);
      ctx.fill();
    });
    hero(ctx, w * 0.5, h * 0.18, Math.min(w, h) * 0.13, shirt, "#1e293b");
  } else {
    [
      ["#fde047", 0.28, 0.58],
      ["#f9a8d4", 0.5, 0.52],
      ["#fff", 0.72, 0.6],
    ].forEach(([color, px, py]) => {
      ctx.fillStyle = color as string;
      ctx.beginPath();
      ctx.ellipse(w * (px as number), h * (py as number), w * 0.08, h * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
    });
    hero(ctx, w * 0.22, h * 0.42, Math.min(w, h) * 0.15, shirt, "#1e293b");
  }
}

export function GameArt({ art, seed = 1 }: { art: Experience["art"]; seed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const paint = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 320;
      const h = parent?.clientHeight || 180;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, w, h, art, seed);
    };
    paint();
    const ro = new ResizeObserver(paint);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, [art, seed]);

  return <canvas ref={ref} className="block h-full w-full" aria-hidden />;
}
