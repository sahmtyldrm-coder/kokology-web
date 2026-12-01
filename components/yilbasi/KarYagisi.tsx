"use client";

import { useEffect, useRef } from "react";
import { YILBASI } from "@/lib/yilbasi";

/**
 * Sayfanın üstünde süzülen kar. Tek <canvas>, tıklamaları engellemez.
 *
 * - "Hareketi azalt" açık ziyaretçide hiç çizilmez.
 * - Sekme arka plandayken durur (pil/işlemci).
 * - Mobilde tane sayısı yarıya iner.
 * - <html data-yilbasi> yoksa (süre dolmuş, önbellekte eski sayfa) başlamaz.
 */
export function KarYagisi() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // <head> betiği <html data-yilbasi> ekliyor; ama bir hidrasyon farkında
    // (ör. iOS Safari'nin telefon numaralarını bağlantıya çevirmesi) React
    // <html>'i yeniden kurup bu özniteliği silebiliyor. Burada yeniden koy.
    if (Date.now() >= Date.parse(YILBASI.BITIS)) return;
    document.documentElement.setAttribute("data-yilbasi", "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    type Tane = { x: number; y: number; r: number; vy: number; faz: number; sal: number; a: number };
    let taneler: Tane[] = [];

    const yeniTane = (rastgeleY: boolean): Tane => {
      const r = 0.7 + Math.random() * 2.3;
      return {
        x: Math.random() * w,
        y: rastgeleY ? Math.random() * h : -10,
        r,
        // Büyük taneler (yakındakiler) daha hızlı düşer — derinlik hissi
        vy: 0.25 + r * 0.32,
        faz: Math.random() * Math.PI * 2,
        sal: 0.3 + Math.random() * 0.9,
        a: 0.35 + Math.random() * 0.55,
      };
    };

    const boyutla = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const adet = Math.round((w < 640 ? 45 : 110) * Math.min(1, (w * h) / (1440 * 900) + 0.35));
      taneler = Array.from({ length: adet }, () => yeniTane(true));
    };
    boyutla();

    let raf = 0;
    let onceki = performance.now();
    const ciz = (t: number) => {
      const dt = Math.min(3, (t - onceki) / 16.67);
      onceki = t;
      ctx.clearRect(0, 0, w, h);
      for (const k of taneler) {
        k.faz += 0.012 * dt;
        k.y += k.vy * dt;
        k.x += Math.sin(k.faz) * k.sal * 0.5 * dt;
        if (k.y > h + 10) Object.assign(k, yeniTane(false));
        if (k.x > w + 10) k.x = -10;
        if (k.x < -10) k.x = w + 10;
        ctx.beginPath();
        ctx.fillStyle = `rgba(250, 246, 238, ${k.a})`;
        ctx.arc(k.x, k.y, k.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(ciz);
    };
    raf = requestAnimationFrame(ciz);

    const gorunurluk = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        onceki = performance.now();
        raf = requestAnimationFrame(ciz);
      }
    };
    window.addEventListener("resize", boyutla);
    document.addEventListener("visibilitychange", gorunurluk);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", boyutla);
      document.removeEventListener("visibilitychange", gorunurluk);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
