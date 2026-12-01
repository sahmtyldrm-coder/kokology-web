"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "motion/react";
import { nav } from "@/content/tr";
import { useIsletme } from "@/components/IsletmeSaglayici";
import { Wordmark } from "@/components/Wordmark";
import { YilbasiSerit } from "@/components/YilbasiSusleri";

/**
 * Bağlantı türünü hedefe göre seçer: sayfa içi çapalar (#) normal <a> ile
 * çalışmalı, rota geçişleri ise next/link ile ön yüklenip anında açılmalı.
 */
function NavLink({
  href,
  label,
  onNavigate,
  className = "font-sans text-sm font-medium text-bone/70 transition-colors hover:text-brass",
}: {
  href: string;
  label: string;
  onNavigate?: () => void;
  className?: string;
}) {
  if (href.startsWith("#")) {
    return (
      <a href={href} onClick={onNavigate} className={className}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onNavigate} className={className}>
      {label}
    </Link>
  );
}

/**
 * Kalıcı minimal nav.
 * Hero üzerindeyken şeffaf, kaydırınca zemin kazanır.
 * Mobilde tam ekran katman; Escape ile kapanır, arkadaki sayfa kilitlenir.
 */
export function Nav() {
  const { isletme } = useIsletme();
  const [scrolled, setScrolled] = useState(false);
  // Şeffaf çubuğun altında açık renkli bir bölüm (ör. yılbaşı parşömeni)
  // varsa yazılar koyu mürekkebe döner — yoksa krem üstünde krem kalırdı.
  const [acikZemin, setAcikZemin] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 80);
    const el = document.elementsFromPoint(window.innerWidth / 2, 90).find(
      (e) => !e.closest("header") && e.tagName !== "CANVAS",
    );
    setAcikZemin(!!el?.closest("[data-acik-zemin]"));
  });

  // Katman açıkken arka plan kaymasın, Escape kapatsın
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        data-zemin={scrolled && !open && acikZemin ? "acik" : undefined}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          open
            ? "border-b border-bone/10 bg-charcoal/92 backdrop-blur-md"
            : scrolled
              ? /* Kaydırınca düz siyah bant yok: şeffaf, yalnızca yazıların
                   okunması için üstten hafif bir gölge erir. */
                "border-b border-transparent bg-gradient-to-b bg-no-repeat from-charcoal/55 to-transparent [text-shadow:0_1px_8px_rgb(0_0_0/0.7)]"
              : "border-b border-transparent"
        }`}
      >
        <YilbasiSerit />
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 sm:h-18 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label={nav.brandHome}
            className="transition-colors hover:text-brass"
          >
            <Wordmark className="text-xl sm:text-2xl" />
          </Link>

          {/* Masaüstü bağlantıları */}
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.links.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
            {/*
              Nav'daki eylem "Menüyü Gör": hero'da zaten kırmızı "Ara" var,
              ikisi de kırmızı olsa aynı ekranda iki ateşleme aksiyonu görünür
              ve kırmızının anlamı dağılırdı.
            */}
            <Link
              href="/menu"
              className="inline-flex min-h-[44px] items-center rounded-full border border-brass/60 px-6 font-sans text-sm font-semibold text-brass transition-colors hover:bg-brass hover:text-charcoal"
            >
              {nav.cta.menu}
            </Link>
          </nav>

          {/* Mobil menü düğmesi — 44px dokunmatik hedef */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobil-menu"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 block h-px w-full bg-bone transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-full bg-bone transition-all duration-300 ${
                  open ? "top-1/2 -rotate-45" : "bottom-0.5"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobil katman */}
      {open && (
        <motion.div
          id="mobil-menu"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-40 flex flex-col justify-center bg-charcoal px-5 pt-16 lg:hidden"
        >
          <nav className="flex flex-col gap-1">
            {nav.links.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                onNavigate={() => setOpen(false)}
                className="font-display py-3 text-4xl text-bone transition-colors hover:text-brass"
              />
            ))}
          </nav>

          <a
            href={`tel:${isletme.phone.e164}`}
            data-olcum="ara"
            className="mt-10 font-sans text-lg text-bone/60 transition-colors hover:text-brass"
          >
            {isletme.phone.display}
          </a>
        </motion.div>
      )}
    </>
  );
}
