"use client";
import { useEffect, useRef } from "react";

const palettes = [
  { h: 190, s: 90 },
  { h: 200, s: 85 },
  { h: 170, s: 80 },
  { h: 260, s: 70 },
  { h: 210, s: 80 },
  { h: 180, s: 85 },
];

class Cell {
  x = 0; y = 0; r = 0; vx = 0; vy = 0;
  phase = 0; speed = 0; depth = 0; hue = 0; sat = 0;

  reset(W: number, H: number) {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.r = Math.random() * 30 + 10;
    this.vx = (Math.random() - 0.5) * 0.15;
    this.vy = (Math.random() - 0.5) * 0.15;
    this.phase = Math.random() * Math.PI * 2;
    this.speed = Math.random() * 0.01 + 0.006;
    this.depth = Math.random();
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    this.hue = pal.h + Math.random() * 20 - 10;
    this.sat = pal.s + Math.random() * 10;
  }

  update(W: number, H: number) {
    this.x += this.vx;
    this.y += this.vy;
    this.phase += this.speed;
    if (this.x < -60) this.x = W + 60;
    if (this.x > W + 60) this.x = -60;
    if (this.y < -60) this.y = H + 60;
    if (this.y > H + 60) this.y = -60;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const pulse = 0.5 + Math.sin(this.phase) * 0.5;
    const alpha = (0.08 + this.depth * 0.14) * (0.5 + pulse * 0.5);
    const r = this.r * (0.9 + pulse * 0.15);

    const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r);
    grad.addColorStop(0, `hsla(${this.hue},${this.sat}%,80%,${alpha * 4})`);
    grad.addColorStop(0.2, `hsla(${this.hue},${this.sat}%,65%,${alpha * 2.2})`);
    grad.addColorStop(0.55, `hsla(${this.hue},${this.sat}%,50%,${alpha * 0.7})`);
    grad.addColorStop(1, `hsla(${this.hue},${this.sat}%,30%,0)`);
    ctx.beginPath();
    ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    if (this.depth > 0.3) {
      const g2 = ctx.createRadialGradient(this.x, this.y, r * 0.6, this.x, this.y, r * 4);
      g2.addColorStop(0, `hsla(${this.hue},${this.sat}%,55%,${alpha * 0.6})`);
      g2.addColorStop(1, `hsla(${this.hue},${this.sat}%,35%,0)`);
      ctx.beginPath();
      ctx.arc(this.x, this.y, r * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = g2;
      ctx.fill();
    }
  }
}

export default function BioCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;
    const resize = () => {
      W = c.width = c.offsetWidth;
      H = c.height = c.offsetHeight;
    };
    resize();
    setTimeout(resize, 0);
    window.addEventListener("resize", resize);

    const cells: Cell[] = [];
    for (let i = 0; i < 48; i++) {
      const cell = new Cell();
      cell.reset(W, H);
      cells.push(cell);
    }

    let t = 0;
    let raf: number;

    const drawAmbient = () => {
      const pools = [
        { x: W * 0.12, y: H * 0.25, r: W * 0.2, h: 195, a: 0.025 },
        { x: W * 0.7, y: H * 0.15, r: W * 0.18, h: 200, a: 0.02 },
        { x: W * 0.85, y: H * 0.5, r: W * 0.16, h: 260, a: 0.018 },
        { x: W * 0.5, y: H * 0.6, r: W * 0.22, h: 180, a: 0.02 },
        { x: W * 0.3, y: H * 0.8, r: W * 0.15, h: 210, a: 0.015 },
        { x: W * 0.9, y: H * 0.8, r: W * 0.14, h: 190, a: 0.012 },
      ];
      pools.forEach((p) => {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `hsla(${p.h},80%,50%,${p.a})`);
        g.addColorStop(1, `hsla(${p.h},80%,30%,0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      });
    };

    const drawTendrils = () => {
      for (let i = 0; i < cells.length; i++) {
        for (let j = i + 1; j < cells.length; j++) {
          const a = cells[i], b = cells[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 260) {
            const alpha = (1 - dist / 260) * 0.1;
            const mx = (a.x + b.x) / 2 + Math.sin(t * 0.001 + i) * 25;
            const my = (a.y + b.y) / 2 + Math.cos(t * 0.001 + j) * 25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.quadraticCurveTo(mx, my, b.x, b.y);
            const hue = (a.hue + b.hue) / 2;
            ctx.strokeStyle = `hsla(${hue},80%,55%,${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      t++;
      ctx.clearRect(0, 0, W, H);
      drawAmbient();
      cells.forEach((c) => c.update(W, H));
      drawTendrils();
      cells.sort((a, b) => a.depth - b.depth);
      cells.forEach((c) => c.draw(ctx));
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="bio-canvas" style={{ width: "100%", height: "100%" }} />;
}
