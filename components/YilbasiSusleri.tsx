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

/**
 * Kategori kartının sol üst köşesine takılmış Noel şapkası. Kadife kırmızı,
 * kürk bant ve ponpon — Leonardo-Noel Baba görsellerindeki şapkanın renkleri.
 * Kapsayıcı `relative` olmalı.
 */
export function NoelSapkasi({ id }: { id: string }) {
  const k = `sapka-${id}`;
  return (
    <svg
      aria-hidden
      viewBox="0 0 130 104"
      className="yb-goster pointer-events-none absolute -top-11 -left-6 z-10 w-[5.5rem] -rotate-[16deg] drop-shadow-[0_6px_6px_rgba(0,0,0,0.55)] sm:w-24"
    >
      <defs>
        <linearGradient id={`${k}-kadife`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#5e0a10" />
          <stop offset="0.45" stopColor="#a3141d" />
          <stop offset="0.7" stopColor="#c62530" />
          <stop offset="1" stopColor="#7d0e15" />
        </linearGradient>
        <linearGradient id={`${k}-kurk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.6" stopColor="#efe6d4" />
          <stop offset="1" stopColor="#c9bca3" />
        </linearGradient>
        <radialGradient id={`${k}-ponpon`} cx="0.38" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#ece2cf" />
          <stop offset="1" stopColor="#bfb196" />
        </radialGradient>
      </defs>
      {/* Gövde: yukarı çıkıp sağa sarkan uç */}
      <path
        d="M16 76 C 20 44, 40 18, 72 12 C 96 8, 114 18, 116 40 C 108 32, 98 30, 90 36 C 82 44, 88 58, 100 70 Z"
        fill={`url(#${k}-kadife)`}
      />
      {/* Kadife kıvrım ışığı */}
      <path
        d="M34 62 C 40 40, 54 24, 74 19"
        stroke="#e0505a"
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M88 38 C 82 46, 86 58, 96 68" stroke="#3d060a" strokeOpacity="0.4" strokeWidth="3" fill="none" />
      {/* Kürk bant */}
      <path
        d="M8 74 C 30 64, 74 60, 106 66 C 112 72, 111 84, 106 90 C 76 84, 34 86, 11 96 C 4 90, 3 80, 8 74 Z"
        fill={`url(#${k}-kurk)`}
      />
      <path
        d="M14 80 q4 -3 8 0 q4 -3 8 0 q4 -3 8 -1 q4 -3 8 -1 q4 -3 8 -1 q4 -2 8 -1 q4 -2 8 0 q4 -2 8 0 q4 -2 8 1 q3 -1 6 2"
        stroke="#d8ccb4"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Ponpon */}
      <circle cx="116" cy="42" r="11" fill={`url(#${k}-ponpon)`} />
    </svg>
  );
}
