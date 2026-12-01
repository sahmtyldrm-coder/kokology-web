import { YILBASI } from "@/lib/yilbasi";

/*
 * Yılbaşı süsleri. Hepsi varsayılan olarak gizli; <html data-yilbasi> varken
 * CSS ile görünür (bkz. lib/yilbasi.ts, globals.css "Yılbaşı teması").
 */

/** Sabit (deterministik) kıvılcım dizisi — sunucu/istemci aynı HTML'i üretir. */
const KIVILCIMLAR = Array.from({ length: 26 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    left: `${(8 + r(1) * 88).toFixed(1)}%`,
    b: `${(2 + r(2) * 3).toFixed(1)}px`,
    s: `${(7 + r(3) * 8).toFixed(1)}s`,
    g: `${(-r(4) * 14).toFixed(1)}s`,
    x: `${Math.round((r(5) - 0.5) * 120)}px`,
  };
});

/** Ocaktan yukarı süzülen pirinç kıvılcımlar — Hero'nun arka katmanı. */
export function YilbasiKivilcim() {
  return (
    <div
      aria-hidden
      className="yb-goster yb-kivilcim pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {KIVILCIMLAR.map((k, i) => (
        <span
          key={i}
          style={
            {
              left: k.left,
              "--b": k.b,
              "--s": k.s,
              "--g": k.g,
              "--x": k.x,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Nav'ın üstündeki ince koyu kırmızı şerit. */
export function YilbasiSerit() {
  return (
    <div className="yb-goster border-b border-brass/25 bg-[#7a1a1e]">
      <p className="mx-auto flex h-8 max-w-[1400px] items-center justify-center gap-2 px-5 text-center font-sans text-[0.72rem] font-medium tracking-wide text-brass sm:text-xs">
        <span aria-hidden>✦</span>
        <span>
          {YILBASI.serit.kisa}
          <span className="hidden sm:inline"> · {YILBASI.serit.uzun}</span>
        </span>
        <span aria-hidden>✦</span>
      </p>
    </div>
  );
}

/** Logo yanındaki küçük pirinç yıldız. */
export function YilbasiYildiz() {
  return (
    <span
      aria-hidden
      className="yb-goster pointer-events-none absolute -top-1 -right-3 text-[0.7rem] leading-none text-brass drop-shadow-[0_0_6px_var(--color-brass)]"
    >
      ✦
    </span>
  );
}

/** Menü kartı köşesine kurdele. Kartın kapsayıcısı overflow-hidden olmalı. */
export function YilbasiKurdele() {
  return (
    <span aria-hidden className="yb-goster yb-kurdele">
      Yeni yıl
    </span>
  );
}

/** Menünün başındaki "Yılbaşı sofrası" notu. Fiyat/kampanya içermez. */
export function YilbasiSofraNotu({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`yb-goster rounded-sm border border-brass/35 bg-[linear-gradient(120deg,color-mix(in_oklab,var(--color-brick)_22%,transparent),transparent_70%)] px-6 py-5 ${className}`}
    >
      <p className="font-hand text-3xl leading-none text-brass">
        <span aria-hidden className="mr-2 text-xl">✦</span>
        {YILBASI.sofra.baslik}
      </p>
      <p className="mt-2 max-w-[60ch] font-serif text-lg text-bone/80 italic">
        {YILBASI.sofra.metin}
      </p>
    </aside>
  );
}
