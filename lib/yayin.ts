/**
 * İleri tarihli yayın.
 *
 * Blog yazısı `durum = 'yayinda'` olsa bile yayın tarihi gelmeden sitede
 * görünmez: liste, yazı sayfası, sitemap, llms.txt ve şema bu kontrolden geçer.
 * Böylece bir ayın yazıları tek seferde girilip her biri kendi gününde açılır.
 * Önbellek (revalidate 3600) yüzünden yazı o gün en geç ~1 saat içinde çıkar.
 *
 * Tarih Türkiye saatine göre hesaplanır; Vercel sunucuları UTC'de çalışır.
 */
export function bugunTR(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** "YYYY-MM-DD…" biçimindeki yayın tarihi bugün ya da daha önceyse true. */
export function yayinTarihiGeldi(tarih: string | null | undefined): boolean {
  if (!tarih) return true;
  return String(tarih).slice(0, 10) <= bugunTR();
}
