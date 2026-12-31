"use client";

import { useEffect, useRef } from "react";

type Petal = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  flip: number;
  color: string;
  /** Thời gian sống còn lại (giây). */
  life: number;
};

const COLORS = ["#f7cfdd", "#fdeef3", "#f3a9c3", "#db4a80"];
const rand = (min: number, max: number) => min + Math.random() * (max - min);

type Burst = { x: number; y: number };

/** Tung cánh hoa từ giữa một phần tử. */
export function burstFrom(el: Element) {
  const r = el.getBoundingClientRect();
  const detail = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  window.dispatchEvent(new CustomEvent<Burst>("petal-burst", { detail }));
}

/**
 * Hiệu ứng dùng chung cho cả trang, điều khiển bằng thuộc tính HTML:
 * - data-burst: bấm vào thì tung cánh hoa
 * - data-tilt: thẻ nghiêng 3D theo chuột
 * - data-parallax: vùng cung cấp --mx, --my (từ -1 đến 1) theo chuột
 */
export function Effects() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const abort = new AbortController();
    const { signal } = abort;
    let burst: Petal[] = [];
    let frame = 0;
    let last = 0;
    let w = 0;
    let h = 0;

    function resize() {
      const dpr = Math.min(devicePixelRatio, 1.5);
      w = innerWidth;
      h = innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(p: Petal) {
      const c = ctx!;
      c.save();
      c.globalAlpha = Math.min(1, p.life * 1.6);
      c.translate(p.x, p.y);
      c.rotate(p.angle);
      c.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.flip)));
      c.fillStyle = p.color;
      c.beginPath();
      c.moveTo(0, p.size);
      c.bezierCurveTo(-p.size, p.size * 0.3, -p.size * 0.8, -p.size, 0, -p.size * 0.7);
      c.bezierCurveTo(p.size * 0.8, -p.size, p.size, p.size * 0.3, 0, p.size);
      c.fill();
      c.restore();
    }

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx!.clearRect(0, 0, w, h);

      burst = burst.filter((p) => (p.life -= dt) > 0);
      for (const p of burst) {
        const drag = Math.exp(-2.2 * dt);
        p.vx *= drag;
        p.vy = p.vy * drag + 420 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.flip += dt * 7;
        p.angle += p.spin * 4 * dt;
        draw(p);
      }

      frame = burst.length ? requestAnimationFrame(tick) : 0;
    }

    function start() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function explode({ x, y }: Burst) {
      for (let i = 0; i < 46; i++) {
        const a = rand(0, 6.28);
        const speed = rand(120, 760);
        burst.push({
          x,
          y,
          size: rand(7, 15),
          angle: rand(0, 6.28),
          spin: rand(-1.2, 1.2),
          flip: rand(0, 6.28),
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 180,
          color: COLORS[i % COLORS.length],
          life: rand(0.9, 1.9),
        });
      }
      burst = burst.slice(-260);
      start();
    }

    // Tạm dừng hiệu ứng lặp ở những phần khách không nhìn thấy.
    const sleeper = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
    });
    document.querySelectorAll("main > *, footer").forEach((el) => sleeper.observe(el));

    let tilted: HTMLElement | null = null;
    const reset = () => {
      tilted?.style.removeProperty("--rx");
      tilted?.style.removeProperty("--ry");
      tilted = null;
    };

    addEventListener("resize", resize, { signal });
    addEventListener(
      "petal-burst",
      (e) => {
        explode((e as CustomEvent<Burst>).detail);
      },
      { signal },
    );
    document.addEventListener(
      "click",
      (e) => {
        const el = (e.target as Element).closest("[data-burst]");
        if (el) burstFrom(el);
      },
      { signal },
    );
    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        const target = e.target as Element;

        const area = target.closest<HTMLElement>("[data-parallax]");
        if (area) {
          area.style.setProperty("--mx", ((e.clientX / w) * 2 - 1).toFixed(3));
          area.style.setProperty("--my", ((e.clientY / h) * 2 - 1).toFixed(3));
        }

        const card = target.closest<HTMLElement>("[data-tilt]");
        if (card !== tilted) reset();
        if (card) {
          tilted = card;
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--rx", `${((0.5 - py) * 9).toFixed(2)}deg`);
          card.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
          card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        }
      },
      { signal, passive: true },
    );
    document.documentElement.addEventListener("pointerleave", reset, { signal });

    resize();
    return () => {
      abort.abort();
      sleeper.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[45] size-full" />;
}
