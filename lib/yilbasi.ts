/**
 * Yılbaşı teması — "Leonardo'nun Yılbaşı Defteri". Tek açma/kapama noktası.
 *
 * İki katman:
 *  1. Sunucu: büyük parçalar (hero görseli, defter bölümü, kar) `yilbasiAktif()`
 *     ile render edilir. Sayfalar saatlik yenilendiği için BITIS geçince en
 *     geç bir saat içinde kendiliğinden kalkar.
 *  2. Tarayıcı: <head>'deki betik <html data-yilbasi> ekler; küçük süsler
 *     (şerit, kart karı, el yazısı satır) CSS ile buna bağlı — önbellekte
 *     eski sayfa kalsa bile BITIS'te anında gizlenir, yanıp sönme olmaz.
 *
 * Kapatmak için AKTIF = false yapın.
 */
export const YILBASI = {
  AKTIF: true,
  /** Bu andan itibaren tema görünmez (İstanbul saati). */
  BITIS: "2027-01-02T00:00:00+03:00",
  /** Geri sayımın hedefi. */
  YENI_YIL: "2027-01-01T00:00:00+03:00",
  serit: { kisa: "31 Aralık'ta da açığız", uzun: "Yeni yıl sofrası ocaktan kurulur" },
  witty: "Yeni yıla kokoreçle girilir.",
  /** Hero "kapınızı biz çalalım" sahnesindeki el yazısı satır. */
  kapiWitty: "Havalar soğuk, kapınızı biz çalalım.",
} as const;

export function yilbasiAktif(simdi = Date.now()): boolean {
  return YILBASI.AKTIF && simdi < Date.parse(YILBASI.BITIS);
}

export const yilbasiBetigi = YILBASI.AKTIF
  ? `try{if(Date.now()<${Date.parse(YILBASI.BITIS)})document.documentElement.setAttribute("data-yilbasi","")}catch(e){}`
  : "";

/** Defterin üç sayfası — Aralık Leonardo-Noel Baba kreatifleriyle aynı sahneler. */
export const DEFTER_SAYFALARI = [
  {
    no: "I",
    baslik: "Yılbaşı sokağı",
    not: "Işıkları gezerken uğra. Kokoreç sıcak, ocak açık.",
    kenarNotu: "Cadde Ataevler'de",
    gorsel: "/images/yilbasi/kokology-yilbasi-leonardo-sokak.jpg",
    alt: "Noel Baba kıyafetli Leonardo, elinde kokoreç, ışıklı karlı yılbaşı sokağını gösteriyor",
    odak: "50% 30%",
    aksiyon: { metin: "Yol tarifi", href: "#bul-bizi", olcum: "yol_tarifi" },
  },
  {
    no: "II",
    baslik: "Noel Baba molası",
    not: "Uykuluklu kokoreç, midye, köfte. Noel Baba bile molayı burada verdi.",
    kenarNotu: "her gece 03.00'e kadar",
    gorsel: "/images/yilbasi/kokology-yilbasi-leonardo-mola.jpg",
    alt: "Noel Baba kıyafetli Leonardo masada; önünde kokoreç, midye ve köfte, yanında mum",
    odak: "50% 45%",
    aksiyon: { metin: "Menüye bak", href: "/menu", olcum: "menu" },
  },
  {
    no: "III",
    baslik: "Kapınızı biz çalalım",
    not: "Havalar soğuk. Sıcak kokoreç kapınıza gelsin.",
    kenarNotu: "Yemeksepeti · Trendyol Go",
    gorsel: "/images/yilbasi/kokology-yilbasi-leonardo-kapi-paketli.jpg",
    alt: "Noel Baba kıyafetli Leonardo karlı bir gecede kapıyı çalıyor, elindeki Kokology baskılı kese kâğıdından duman tütüyor",
    odak: "50% 52%",
    aksiyon: { metin: "Sipariş ver", href: "/siparis", olcum: undefined },
  },
] as const;
