/**
 * Yılbaşı teması — tek açma/kapama noktası.
 *
 * Tema, <head>'deki satır içi betikle <html data-yilbasi> eklenerek açılır;
 * tüm süsler CSS'te bu özniteliğe bağlı. Böylece:
 *  - Sayfalar statik kalır, yeniden yayın gerekmez.
 *  - BITIS geçince tema ziyaretçinin tarayıcısında kendiliğinden kalkar.
 *  - İlk boyamadan önce karar verildiği için yanıp sönme olmaz.
 *
 * Kapatmak için AKTIF = false yapın.
 */
export const YILBASI = {
  AKTIF: true,
  /** Bu andan itibaren tema görünmez (İstanbul saati). */
  BITIS: "2027-01-02T00:00:00+03:00",
  serit: { kisa: "31 Aralık'ta da açığız", uzun: "Yeni yıl sofrası ocaktan kurulur" },
  witty: "Yeni yıla kokoreçle girilir.",
  sofra: {
    baslik: "Yılbaşı sofrası",
    metin:
      "Kokoreç, midye, yanına bir şalgam. Yeni yıl masası, ateşin başında kurulur.",
  },
} as const;

export const yilbasiBetigi = YILBASI.AKTIF
  ? `try{if(Date.now()<${Date.parse(YILBASI.BITIS)})document.documentElement.setAttribute("data-yilbasi","")}catch(e){}`
  : "";
