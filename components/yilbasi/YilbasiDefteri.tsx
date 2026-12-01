import Image from "next/image";
import Link from "next/link";
import { DEFTER_SAYFALARI } from "@/lib/yilbasi";
import { GeriSayim } from "@/components/yilbasi/GeriSayim";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

/**
 * "Leonardo'nun Yılbaşı Defteri" — ana sayfada hero'nun hemen altı.
 *
 * Leonardo'nun defterleri (codex) gibi: parşömen zemin, mürekkep el yazısı,
 * kenar notları, aynadan yazı. Üç sayfa, Aralık'taki Leonardo-Noel Baba
 * reklam serisinin aynı üç sahnesi — site ile reklam aynı hikâyeyi anlatır.
 */
const EGIM = ["-rotate-[1.6deg]", "rotate-[1.1deg]", "-rotate-[0.6deg]"];

export function YilbasiDefteri() {
  return (
    <section
      aria-labelledby="yilbasi-defteri"
      data-acik-zemin
      className="parsomen relative overflow-hidden px-5 py-20 text-[#2b1d12] sm:px-8 md:py-28 lg:px-12"
    >
      {/* Sayfanın kenarlarındaki eski kâğıt gölgesi */}
      <div aria-hidden className="parsomen-kenar pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal className="block">
          <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#7a1a1e]">
            Codex Kokology · Kış 2026
          </p>

          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="yilbasi-defteri"
              className="font-serif text-4xl leading-[1.05] font-light italic sm:text-5xl lg:text-6xl"
            >
              Leonardo&rsquo;nun yılbaşı defteri
            </h2>

            {/* Leonardo notlarını aynadan yazardı */}
            <div className="lg:text-right">
              <p
                aria-hidden
                className="font-hand inline-block -scale-x-100 text-4xl leading-none text-[#5a3a24]/80 sm:text-5xl"
              >
                Buon anno nuovo
              </p>
              <p className="font-hand mt-2 text-xl text-[#7a1a1e]">
                Leonardo notlarını aynadan yazardı. Çevirisi: Mutlu yıllar.
              </p>
            </div>
          </div>

          <MurekkepCizgi className="mt-8 h-3 w-full text-[#5a3a24]/40" />
        </Reveal>

        <RevealGroup as="ul" stagger={0.12} className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-12">
          {DEFTER_SAYFALARI.map((s, i) => (
            <RevealItem as="li" key={s.no} className="group">
              <figure className={`relative ${EGIM[i]} transition-transform duration-500 group-hover:rotate-0`}>
                {/* Bant */}
                <span aria-hidden className="bant absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 rotate-[-3deg]" />
                <div className="relative aspect-[4/5] overflow-hidden border-[6px] border-[#f7f0e1] bg-[#2b1d12] shadow-[0_18px_40px_-18px_rgba(43,29,18,0.7)]">
                  <Image
                    src={s.gorsel}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 92vw"
                    quality={78}
                    style={{ objectPosition: s.odak }}
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>

                {/* Kenar notu — oklu el yazısı */}
                <figcaption className="pointer-events-none absolute -right-2 -bottom-7 flex items-end gap-1 sm:-right-4">
                  <Ok className="h-10 w-12 -scale-x-100 text-[#7a1a1e]" />
                  <span className="font-hand -rotate-3 text-2xl leading-none text-[#7a1a1e]">
                    {s.kenarNotu}
                  </span>
                </figcaption>
              </figure>

              <div className="mt-12">
                <p className="font-hand text-3xl leading-none text-[#5a3a24]/70">{s.no}.</p>
                <h3 className="font-display mt-2 text-3xl text-[#2b1d12] sm:text-4xl">{s.baslik}</h3>
                <p className="mt-3 max-w-[38ch] font-serif text-lg leading-relaxed text-[#2b1d12]/80 italic">
                  {s.not}
                </p>
                <Baglanti
                  href={s.aksiyon.href}
                  olcum={s.aksiyon.olcum}
                  className="font-hand mt-4 inline-flex items-center gap-2 text-2xl text-[#7a1a1e] underline decoration-[#7a1a1e]/40 decoration-wavy underline-offset-[6px] transition-colors hover:text-[#c0272d] hover:decoration-[#c0272d]"
                >
                  {s.aksiyon.metin} <span aria-hidden>→</span>
                </Baglanti>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Geri sayım */}
        <Reveal className="mt-24 block">
          <MurekkepCizgi className="h-3 w-full text-[#5a3a24]/40" />
          <div className="mt-12 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-hand text-3xl text-[#7a1a1e]">Yeni yıla kalan</p>
              <p className="mt-1 max-w-[40ch] font-serif text-base text-[#2b1d12]/70 italic">
                31 Aralık&rsquo;ta da açığız. Sayaç sıfırlandığında ocak hâlâ yanıyor olacak.
              </p>
            </div>
            <GeriSayim />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Baglanti({
  href,
  olcum,
  className,
  children,
}: {
  href: string;
  olcum?: string;
  className: string;
  children: React.ReactNode;
}) {
  if (href.startsWith("#")) {
    return (
      <a href={href} data-olcum={olcum} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} data-olcum={olcum} className={className}>
      {children}
    </Link>
  );
}

/** Elle çekilmiş, hafif titrek mürekkep çizgisi. */
function MurekkepCizgi({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 12" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M2 7 C 120 3, 240 9, 380 6 S 640 3, 780 7 S 1040 9, 1198 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Kenar notlarındaki kıvrık ok. */
function Ok({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" fill="none" aria-hidden className={className}>
      <path
        d="M44 36 C 34 34, 18 30, 10 12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M4 18 L 9 9 L 17 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
