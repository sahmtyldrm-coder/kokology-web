import Image from "next/image";
import { YILBASI } from "@/lib/yilbasi";

/*
 * Küçük yılbaşı süsleri. Varsayılan gizli; <html data-yilbasi> varken CSS ile
 * görünür (bkz. lib/yilbasi.ts, globals.css "Yılbaşı teması").
 */

/** Nav'ın üstündeki ince koyu kırmızı şerit. */
export function YilbasiSerit() {
  return (
    <div className="yb-goster border-b border-brass/25 bg-[#7a1a1e]">
      <p className="mx-auto flex h-8 max-w-[1400px] items-center justify-center gap-2 px-5 text-center font-sans text-[0.72rem] font-medium tracking-wide text-brass sm:text-xs">
        <span aria-hidden>❄</span>
        <span>
          {YILBASI.serit.kisa}
          <span className="hidden sm:inline"> · {YILBASI.serit.uzun}</span>
        </span>
        <span aria-hidden>❄</span>
      </p>
    </div>
  );
}

/** Kartın üst kenarına birikmiş kar. Kapsayıcı `relative` olmalı. */
export function KartKari() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 22"
      preserveAspectRatio="none"
      className="yb-goster kart-kari w-[calc(100%+4px)]"
    >
      <path
        d="M0 9 C 30 5, 52 15, 84 12 C 112 10, 130 4, 160 7 C 196 11, 214 16, 250 12 C 280 9, 300 5, 330 8 C 358 11, 380 14, 400 9 L 400 0 L 0 0 Z"
        fill="#f7f3ea"
      />
    </svg>
  );
}

/**
 * Menü sayfasının başındaki defter sayfası: "Noel Baba molası" tablosu +
 * yılbaşı sofrası notu. Fiyat/kampanya içermez.
 */
export function MenuYilbasiNotu({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="Yılbaşı sofrası"
      className={`parsomen relative overflow-hidden rounded-sm text-[#2b1d12] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div aria-hidden className="parsomen-kenar pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative grid items-center gap-6 p-5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-10 sm:p-8">
        <div className="relative mx-auto w-48 -rotate-2 sm:w-full">
          <span aria-hidden className="bant absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-2" />
          <div className="relative aspect-[4/5] overflow-hidden border-[5px] border-[#f7f0e1] shadow-[0_14px_30px_-14px_rgba(43,29,18,0.8)]">
            <Image
              src="/images/yilbasi/kokology-yilbasi-leonardo-mola.jpg"
              alt="Noel Baba kıyafetli Leonardo masada; önünde kokoreç, midye ve köfte"
              fill
              sizes="(min-width: 640px) 15rem, 12rem"
              quality={78}
              style={{ objectPosition: "50% 48%" }}
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <p className="font-hand text-2xl leading-none text-[#7a1a1e]">Codex Kokology · yılbaşı sayfası</p>
          <p className="font-display mt-3 text-3xl leading-tight sm:text-4xl">
            Noel Baba bile molayı burada verdi
          </p>
          <p className="mt-3 max-w-[52ch] font-serif text-lg leading-relaxed text-[#2b1d12]/80 italic">
            Yılbaşı sofrası ateşin başında kurulur: uykuluklu kokoreç, bir kova midye, yanına şalgam.
            31 Aralık&rsquo;ta da açığız.
          </p>
        </div>
      </div>
    </aside>
  );
}
