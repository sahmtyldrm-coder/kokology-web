"use client";

import { useEffect, useState } from "react";
import { YILBASI } from "@/lib/yilbasi";

const HEDEF = Date.parse(YILBASI.YENI_YIL);

function parcala(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    gun: Math.floor(s / 86400),
    saat: Math.floor((s % 86400) / 3600),
    dakika: Math.floor((s % 3600) / 60),
    saniye: s % 60,
  };
}

/** Mürekkeple yazılmış gibi geri sayım. Süre istemcide hesaplanır. */
export function GeriSayim() {
  const [kalan, setKalan] = useState<number | null>(null);

  useEffect(() => {
    const tik = () => setKalan(HEDEF - Date.now());
    tik();
    const id = setInterval(tik, 1000);
    return () => clearInterval(id);
  }, []);

  if (kalan === null) return <div className="h-[7.5rem]" aria-hidden />;

  if (kalan <= 0) {
    return (
      <p className="font-hand text-5xl text-[#7a1a1e] sm:text-6xl">
        Mutlu yıllar, 2027!
      </p>
    );
  }

  const p = parcala(kalan);
  const birimler: [number, string][] = [
    [p.gun, "gün"],
    [p.saat, "saat"],
    [p.dakika, "dakika"],
    [p.saniye, "saniye"],
  ];

  return (
    <div
      role="timer"
      aria-label={`Yeni yıla ${p.gun} gün ${p.saat} saat ${p.dakika} dakika`}
      className="flex items-end gap-4 sm:gap-8"
    >
      {birimler.map(([deger, ad], i) => (
        <div key={ad} className="flex items-end gap-4 sm:gap-8">
          {i > 0 && (
            <span aria-hidden className="font-hand pb-6 text-3xl text-[#5a3a24]/50">
              ·
            </span>
          )}
          <div className="text-center">
            <span className="font-display block text-5xl leading-none text-[#2b1d12] tabular-nums sm:text-7xl">
              {String(deger).padStart(2, "0")}
            </span>
            <span className="font-hand mt-1 block text-xl text-[#7a1a1e] sm:text-2xl">
              {ad}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
