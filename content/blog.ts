/**
 * BLOG — /blog ve /blog/[slug]
 *
 * Amaç ikili: (1) Google'da "kokoreç nedir", "bursa'da kokoreç nerede yenir"
 * gibi gerçek aramalara cevap vermek, (2) yapay zekâ araçlarının alıntılayacağı
 * net, doğrulanabilir metin üretmek.
 *
 * KURAL — ölçülebilir iddia yok:
 * Kalori ve besin değeri gibi sayılar YAYGIN OLARAK BİLİNEN GENEL aralıklardır,
 * Kokology'nin laboratuvar ölçümü değildir. Metinde bu açıkça yazılıdır.
 * Kesin değer isteniyorsa ürünün analizi yaptırılmalı; o zaman bu yazı
 * gerçek verilerle güncellenir.
 *
 * Faz D'de yazılar admin panelinden girilecek; bu dosya varsayılan içerik olarak
 * kalır ve veri modelinin şeklini belirler.
 */

import { yayinTarihiGeldi } from "@/lib/yayin";

export type Blok =
  | { tip: "paragraf"; metin: string }
  | { tip: "baslik"; metin: string }
  | { tip: "liste"; ogeler: string[] }
  | { tip: "alinti"; metin: string }
  | { tip: "not"; metin: string };

export type Yazi = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** Liste kartında görünen kısa tanıtım */
  ozet: string;
  /** ISO tarih — Article schema datePublished */
  tarih: string;
  guncelleme?: string;
  etiket: string;
  okumaDakika: number;
  image: string;
  alt: string;
  bloklar: Blok[];
  /** Menü veya kategori sayfalarına iç bağlantılar */
  ilgili: { href: string; label: string }[];
};

export const yazilar: Yazi[] = [
  {
    slug: "kokorec-nedir-nasil-yapilir",
    title: "Kokoreç Nedir, Neyden Yapılır, Nasıl Pişirilir? | Kokology Bursa",
    description:
      "Kokoreç nedir, neyden yapılır, nasıl pişirilir? Şişe sarımından ateş yönetimine, baharatından ekmeğine kadar kokorecin bütün aşamaları.",
    h1: "Kokoreç nedir, neyden yapılır, nasıl pişirilir?",
    ozet:
      "Neyden yapıldığı, nasıl sarıldığı, ateşin neden en zor kısım olduğu ve iyi kokoreci kötüsünden ayıran şey.",
    tarih: "2026-08-06",
    etiket: "Temel bilgi",
    okumaDakika: 4,
    image: "/images/mekan/kokology-kokorec-pisirme-acik-mutfak-bursa.jpg",
    alt: "Kokology açık mutfağında kokoreç pişirme anı — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin:
          "Kokoreç, kuzu bağırsağının şişe sarılıp odun veya kömür ateşinde çevrilerek pişirilmesiyle yapılan bir sokak lezzetidir. Türkiye'nin en çok tüketilen, en az konuşulan yemeklerinden biri: herkes bilir, kimse tarifini sormaz.",
      },
      { tip: "baslik", metin: "Neyden yapılır?" },
      {
        tip: "paragraf",
        metin:
          "Temel malzeme kuzu bağırsağıdır. İç kısma genellikle kuzu iç organları (böbrek, yürek, akciğer) yerleştirilir ve bağırsak bunların etrafına sıkıca sarılır. Sarım gevşek olursa pişerken dağılır, fazla sıkı olursa içi pişmez.",
      },
      {
        tip: "paragraf",
        metin:
          "Bazı yerlerde uykuluk (timus bezi) eklenir. Uykuluk daha yumuşak, daha zengin bir doku verir ve fiyatı yukarı çeker. Bizde bu ürün Special Atom adıyla ayrı satılıyor.",
      },
      { tip: "baslik", metin: "Nasıl pişirilir?" },
      {
        tip: "paragraf",
        metin:
          "Sarılmış şiş yatay olarak ateşin üstüne yerleştirilir ve saatlerce yavaşça çevrilir. İşin tamamı ateşin yönetilmesine bakar: şiş ateşe fazla yakınsa dış yüzey yanar, iç kısım çiğ kalır; fazla uzaksa kurur ve sertleşir.",
      },
      {
        tip: "paragraf",
        metin:
          "Doğru pişmiş kokorecin dışı karamelize olmuş, kenarları hafif çıtır, içi yumuşaktır. Bu noktaya kestirmeden ulaşmanın yolu yoktur; olsaydı herkes bulurdu.",
      },
      { tip: "baslik", metin: "Servis: doğrama ve baharat" },
      {
        tip: "paragraf",
        metin:
          "Sipariş verildiği anda şişten kesilen parça tezgâhta satırla doğranır. Kekik ve pul biber bu aşamada eklenir. Baharatı önceden karıştırıp beklettiğinizde kokusu uçar; kokorecin ekmeğe girerken taze baharat kokması gerekir.",
      },
      {
        tip: "paragraf",
        metin:
          "Ekmek sıcak olmalıdır, ılık değil. Soğuyan ekmek kokorecin yağını emmez ve lokma dağılır.",
      },
      { tip: "baslik", metin: "İyi kokoreci ne ayırır?" },
      {
        tip: "liste",
        ogeler: [
          "Ateşin görünür olması — ne pişirdiğini saklamayan tezgâh",
          "Sipariş anında doğranması, önceden hazırlanıp bekletilmemesi",
          "Baharatın servis anında eklenmesi",
          "Ekmeğin sıcak gitmesi",
          "Temizliğin göz önünde olması",
        ],
      },
      {
        tip: "alinti",
        metin: "Kokoreç sabırlı bir iştir. Kestirme yolu yoktur.",
      },
    ],
    ilgili: [
      { href: "/menu/kokorec", label: "Kokoreç fiyatları" },
      { href: "/hakkimizda", label: "Nasıl pişiriyoruz?" },
    ],
  },

  {
    slug: "ceyrek-yarim-tam-kokorec-ne-demek",
    title: "Çeyrek, Yarım, Tam Kokoreç Ne Demek? | Kokology Bursa",
    description:
      "Kokoreç siparişinde çeyrek, yarım, üç çeyrek ve tam ne anlama geliyor? Hangi porsiyon kaç kişilik, ekmek arası ile porsiyon farkı nedir?",
    h1: "Çeyrek, yarım, tam kokoreç ne demek?",
    ozet:
      "İlk kez sipariş verenlerin en çok takıldığı yer. Hangi porsiyon ne kadar, ekmek arası mı porsiyon mu?",
    tarih: "2026-08-06",
    etiket: "Sipariş rehberi",
    okumaDakika: 3,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-06.jpg",
    alt: "Kokology kokoreç ekmek arası, yanında turşu ve şalgam — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin:
          "Kokoreçte porsiyon adları ekmeğin boyunu değil, içine giren kokoreç miktarını anlatır. Tezgâhtaki şişten kesilen parçanın uzunluğu ölçüdür.",
      },
      { tip: "baslik", metin: "Porsiyonlar" },
      {
        tip: "liste",
        ogeler: [
          "Çeyrek — küçük acıkmalar, ayaküstü atıştırma. Tek kişilik hafif porsiyon.",
          "Yarım — standart bir öğün. Çoğu kişinin tercih ettiği boy.",
          "Üç çeyrek — iyi acıkmışlar için. Yarım yetmiyor, tam fazla geliyorsa burası.",
          "Tam — doyurucu tek kişilik ya da iki kişilik paylaşımlık.",
        ],
      },
      { tip: "baslik", metin: "Ekmek arası mı, porsiyon mu?" },
      {
        tip: "paragraf",
        metin:
          "Ekmek arası, doğranmış kokorecin sıcak ekmeğin içine konmasıdır; elde yenir, hızlıdır. Porsiyon ise kokorecin tabakta, ekmeği yanında servis edilmesidir. Aynı ürün, farklı sunum.",
      },
      {
        tip: "paragraf",
        metin:
          "Porsiyon tercih edenler genelde oturarak yiyenler ve yanında turşu, şalgam gibi ekler isteyenler oluyor.",
      },
      { tip: "baslik", metin: "Peki Special Atom?" },
      {
        tip: "paragraf",
        metin:
          "Special Atom, uykuluklu kokoreçtir. Porsiyon büyüklüğünden değil, içeriğinden dolayı ayrı bir kalem. Daha zengin ve daha ağır bir tat arayanlar için.",
      },
      {
        tip: "not",
        metin:
          "Güncel fiyatlar menü sayfamızda. Fiyatlar Nilüfer / Ataevler şubemiz içindir.",
      },
    ],
    ilgili: [
      { href: "/menu/kokorec", label: "Kokoreç porsiyon ve fiyatları" },
      { href: "/menu", label: "Tüm menü" },
    ],
  },

  {
    slug: "bursada-kokorec-nerede-yenir",
    title: "Bursa'da Kokoreç Nerede Yenir? | Kokology Nilüfer Ataevler",
    description:
      "Bursa'da kokoreç yenecek yer ararken nelere bakmalı? Nilüfer ve Ataevler tarafında oturarak, gece geç saatte kokoreç yenebilecek adres.",
    h1: "Bursa'da kokoreç nerede yenir?",
    ozet:
      "Şehirde kokoreç yenecek yer ararken bakılacak beş şey — ve Nilüfer tarafında nereye gidilir.",
    tarih: "2026-08-06",
    etiket: "Bursa rehberi",
    okumaDakika: 4,
    image: "/images/mekan/kokology-kokorec-bursa-nilufer-cadde-ataevler-dis-cephe.jpg",
    alt: "Kokology'nin Cadde Ataevler'deki cam cepheli dükkânı ve aydınlatmalı tabelası — Bursa Nilüfer",
    bloklar: [
      {
        tip: "paragraf",
        metin:
          "Bursa'da kokoreç bulmak zor değil; iyisini bulmak ve oturarak yemek biraz daha zor. Şehirdeki seçeneklerin büyük kısmı ayaküstü tezgâhlar ya da kapanış saati erken olan yerler.",
      },
      { tip: "baslik", metin: "Nelere bakmalı?" },
      {
        tip: "liste",
        ogeler: [
          "Ocak görünüyor mu? Kokorecin nerede ve nasıl piştiğini göremediğiniz yerlerde kalite şansa kalır.",
          "Sipariş anında mı doğranıyor? Önceden doğranıp bekletilen kokoreç kurur.",
          "Kaça kadar açık? Kokoreç çoğunlukla gece yenen bir şey; erken kapanan yer işinize yaramaz.",
          "Oturacak yer var mı? Ayaküstü herkese uygun değil.",
          "Otopark ve ulaşım — özellikle Nilüfer gibi geniş ilçelerde belirleyici.",
        ],
      },
      { tip: "baslik", metin: "Nilüfer / Ataevler tarafı" },
      {
        tip: "paragraf",
        metin:
          "Kokology, Bursa'nın Nilüfer ilçesinde, Ataevler'de. Adres: Yılmaz Akkılıç Cd. No:18/A, Cadde Ataevler içinde. Her gün 11.00'den gece 03.00'e kadar açığız. Otopark hem açık hem kapalı ve ücretsiz.",
      },
      {
        tip: "paragraf",
        metin:
          "İçeride sedirli oturma alanı ve açık hava bölümü var. Ayaküstü alıp gitmek de mümkün, üç saat oturmak da. Wi-Fi ve çocuklar için oyun alanı mevcut.",
      },
      { tip: "baslik", metin: "Kokoreç dışında ne var?" },
      {
        tip: "paragraf",
        metin:
          "Köfte, sucuk ekmek, midye dolma, tavuklu pilav, kokoreçli pilav ve 300 gramlık ızgara bonfileli Sporcu Pilav. Kokoreç yemeyen arkadaşınız da sofrada aç kalmaz.",
      },
    ],
    ilgili: [
      { href: "/bul-bizi", label: "Adres ve yol tarifi" },
      { href: "/menu", label: "Menü ve fiyatlar" },
    ],
  },

  {
    slug: "nilufer-ataevler-gece-acik-kokorec",
    title: "Nilüfer ve Ataevler'de Gece Açık Kokoreç | Kokology Bursa",
    description:
      "Bursa Nilüfer'de gece geç saatte açık kokoreççi arayanlar için: Kokology her gün gece 03.00'e kadar açık. Ataevler, ücretsiz otopark.",
    h1: "Nilüfer ve Ataevler'de gece açık kokoreç",
    ozet:
      "Gece yarısından sonra açık yer bulmak Bursa'da sanıldığından zor. Saatler, konum ve gece gelenler için notlar.",
    tarih: "2026-08-06",
    etiket: "Bursa rehberi",
    okumaDakika: 3,
    image: "/images/mekan/kokology-sedir-oturma-alani-kokorecci-nilufer.jpg",
    alt: "Kokology iç mekânında yeşil kapitone sedirler ve duvardaki Old Master resmi — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin:
          "Kokorecin doğal saati geçtir. Maç çıkışı, mesai sonrası, gece yarısı acıkması — bu yemeğin geleneği akşamdan sonraya kuruludur. Ama Bursa'da gece 24.00'ten sonra açık ve oturulabilir yer sayısı sanıldığından az.",
      },
      { tip: "baslik", metin: "Kokology'nin saatleri" },
      {
        tip: "paragraf",
        metin:
          "Her gün 11.00 – 03.00. Ocak kapanış saatine kadar yanıyor; son siparişe kadar taze kokoreç servis ediliyor.",
      },
      { tip: "baslik", metin: "Gece gelenler için notlar" },
      {
        tip: "liste",
        ogeler: [
          "Otopark hem açık hem kapalı, ücretsiz. Gece park sorunu yok.",
          "Açık hava bölümü var; yaz gecelerinde tercih ediliyor.",
          "Kalabalık saatler genelde 21.00 sonrası. Kuyruk olsa da hızlı akıyor.",
          "Paket almak isteyenler telefonla önceden sipariş verebiliyor: 0531 715 11 95",
        ],
      },
      {
        tip: "paragraf",
        metin:
          "Eve götürmek isteyenler için şişte pişmiş kokoreci dilim dilim ya da kilo hesabıyla da satıyoruz.",
      },
    ],
    ilgili: [
      { href: "/bul-bizi", label: "Konum ve çalışma saatleri" },
      { href: "/menu/kokorec", label: "Kokoreç fiyatları" },
    ],
  },

  {
    slug: "kokorec-kac-kalori",
    title: "Kokoreç Kaç Kalori? Besin Değeri Hakkında | Kokology Bursa",
    description:
      "Kokoreç kaç kalori, besin değeri nedir? Porsiyona göre genel kalori aralıkları ve bu sayıların neden değişkenlik gösterdiği.",
    h1: "Kokoreç kaç kalori?",
    ozet:
      "En çok sorulan sorulardan biri. Genel aralıklar, porsiyonun etkisi ve bu sayıların neden kesin olmadığı.",
    tarih: "2026-08-06",
    etiket: "Merak edilenler",
    okumaDakika: 3,
    image: "/images/urun/kokology-kokorec-porsiyon-bursa-nilufer-06.jpg",
    alt: "Kokology kokoreç porsiyon tabağı, doğranmış kokoreç — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "not",
        metin:
          "Aşağıdaki değerler kokoreç için yaygın olarak kullanılan GENEL tahmini aralıklardır; Kokology ürünlerinin laboratuvar analizi değildir. Kesin değer gerekiyorsa (diyet, tıbbi takip) bir uzmana danışın.",
      },
      {
        tip: "paragraf",
        metin:
          "Kokorecin kalorisi tek bir sayıyla verilemez. İçeriğe giren iç organların oranı, pişirmede eriyip akan yağ miktarı, ekmeğin boyu ve porsiyon büyüklüğü sonucu ciddi biçimde değiştirir. Aynı isimde iki kokoreç, iki farklı değer verebilir.",
      },
      { tip: "baslik", metin: "Neye göre değişir?" },
      {
        tip: "liste",
        ogeler: [
          "Porsiyon — çeyrek ile tam arasında dört kata varan fark var.",
          "Ekmek — ekmek arası porsiyonda kalorinin önemli kısmı ekmekten gelir.",
          "Pişirme — uzun süre ateşte çevrilen kokorecin yağının bir bölümü akar.",
          "İçerik — uykuluk gibi eklerin bulunması değeri yukarı çeker.",
        ],
      },
      { tip: "baslik", metin: "Besin değeri açısından" },
      {
        tip: "paragraf",
        metin:
          "Kokoreç protein ve yağ ağırlıklı bir yiyecektir; karbonhidratın çoğu yanında gelen ekmekten gelir. İç organlar demir ve B12 gibi besinler açısından zengindir, ama aynı zamanda kolesterol içeriği yüksektir.",
      },
      {
        tip: "paragraf",
        metin:
          "Kısacası: ara sıra yenen, keyif için tüketilen bir yemek. Günlük rutin bir öğün olarak değil, sokağın kendi ritmi içinde düşünülmeli.",
      },
    ],
    ilgili: [
      { href: "/blog/kokorec-saglikli-mi", label: "Kokoreç sağlıklı mı?" },
      { href: "/menu/kokorec", label: "Porsiyonlar ve fiyatlar" },
    ],
  },

  {
    slug: "kokorec-saglikli-mi",
    title: "Kokoreç Sağlıklı mı? Merak Edilenler | Kokology Bursa",
    description:
      "Kokoreç sağlıklı mı, temiz mi, nasıl hazırlanmalı? Hijyen, pişirme sıcaklığı ve tüketim sıklığı üzerine dengeli bir bakış.",
    h1: "Kokoreç sağlıklı mı?",
    ozet:
      "Sorunun kısa cevabı yok. Hijyen, pişirme ve sıklık üzerinden dürüst bir değerlendirme.",
    tarih: "2026-08-06",
    etiket: "Merak edilenler",
    okumaDakika: 4,
    image: "/images/mekan/kokology-kokorec-ocagi-mangal-bursa-nilufer.jpg",
    alt: "Kokology'de açık kokoreç ocağı ve mangal — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "not",
        metin:
          "Bu yazı genel bilgi amaçlıdır, tıbbi tavsiye değildir. Kolesterol, tansiyon veya sindirim rahatsızlığı olanlar hekimlerine danışmalı.",
      },
      {
        tip: "paragraf",
        metin:
          "Kokorecin kötü şöhreti büyük ölçüde nasıl yapıldığından geliyor, ne olduğundan değil. Doğru temizlenmiş, doğru saklanmış ve yeterince pişmiş kokoreç, diğer et ürünlerinden farklı bir risk taşımaz. Sorun bu üç şartın hepsinin sağlanmadığı yerlerde çıkıyor.",
      },
      { tip: "baslik", metin: "Belirleyici olan üç şey" },
      {
        tip: "liste",
        ogeler: [
          "Temizlik — bağırsağın işlenmesi ve temizlenmesi işin en kritik aşaması. Bu aşamada yapılan hata sonradan telafi edilemez.",
          "Soğuk zincir — hazırlanan ürünün ocağa girene kadar doğru sıcaklıkta saklanması.",
          "Pişirme — yeterli sıcaklık ve süre. Kokoreç saatlerce çevrilir; bu sadece lezzet meselesi değil, güvenlik meselesidir.",
        ],
      },
      { tip: "baslik", metin: "Müşteri olarak neye bakabilirsiniz?" },
      {
        tip: "paragraf",
        metin:
          "Ocağın görünür olması iyi bir işarettir. Tezgâhın temizliği, personelin eldiven ve hijyen alışkanlığı, kokorecin sipariş anında doğranması — bunlar dışarıdan gözlenebilir şeyler. Kapalı mutfakta neyin nasıl yapıldığını bilemezsiniz.",
      },
      { tip: "baslik", metin: "Sıklık meselesi" },
      {
        tip: "paragraf",
        metin:
          "Kokoreç yağ ve kolesterol açısından zengin bir yiyecek. Haftanın her günü yenecek bir şey değil; zaten kimse öyle tüketmiyor. Ara sıra, keyif için, doğru yerde yendiğinde mesele yok.",
      },
      {
        tip: "alinti",
        metin: "Sorun kokorecin kendisi değil, nerede yediğiniz.",
      },
    ],
    ilgili: [
      { href: "/hakkimizda", label: "Ocağımız ve mutfağımız" },
      { href: "/blog/kokorec-kac-kalori", label: "Kokoreç kaç kalori?" },
    ],
  },

  {
    slug: "kokorec-yanina-ne-icilir",
    title: "Kokoreç Yanına Ne İçilir? Ayran mı Şalgam mı? | Kokology Bursa",
    description:
      "Kokorecin yanına ayran mı, şalgam mı, turşu suyu mu? Hangi içecek neden yakışıyor, Kokology'de neler var?",
    h1: "Kokoreç yanına ne içilir?",
    ozet:
      "Ayran ekolü, şalgam ekolü ve arada kalanlar. Hangisi neden yakışıyor?",
    tarih: "2026-08-06",
    etiket: "Sipariş rehberi",
    okumaDakika: 3,
    image: "/images/icecek/kokology-icecekler-ayran-salgam-gazoz-bursa-nilufer.jpg",
    alt: "Kokology'de satılan içecekler: Özerhisar ve Sütaş ayran, acılı şalgam, Uludağ gazoz ve maden suyu, Coca-Cola — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin:
          "Kokorecin yanına ne içileceği masada tartışma çıkaran nadir konulardan biri. Üç ekol var ve üçünün de mantığı sağlam.",
      },
      { tip: "baslik", metin: "Ayran ekolü" },
      {
        tip: "paragraf",
        metin:
          "Çoğunluk burada. Ayranın yoğun kıvamı ve hafif tuzu, kokorecin yağını keser; ağızda kalan ağırlığı temizler. Tartışma çıkarmayan, güvenli tercih.",
      },
      { tip: "baslik", metin: "Şalgam ekolü" },
      {
        tip: "paragraf",
        metin:
          "Daha az kişi, daha iddialı bir grup. Şalgamın ekşiliği ve acısı kokorecin baharatını bastırmak yerine yukarı çeker; tat daha keskin hâle gelir. Acılı tercih edenler bu etkiyi arıyor.",
      },
      { tip: "baslik", metin: "Turşu suyu ve gazozlar" },
      {
        tip: "paragraf",
        metin:
          "Turşu suyu ikisinin arasında durur: ekşi ama şalgam kadar baskın değil. Gazoz tarafında ise Uludağ'ın sade ve portakallısı, soğuk maden suyu ve klasik kola var. Gazın kendisi de yağı kesen bir etki yapıyor.",
      },
      {
        tip: "not",
        metin:
          "Kokology'de Özerhisar ve Sütaş ayran, acılı şalgam, turşu suyu, Uludağ gazoz ve maden suyu ile Coca-Cola bulunuyor.",
      },
    ],
    ilgili: [
      { href: "/menu/icecekler", label: "İçecekler ve fiyatları" },
      { href: "/menu/kokorec", label: "Kokoreç fiyatları" },
    ],
  },

  {
    slug: "bursa-kokorec-fiyatlari-ne-kadar",
    title: "Bursa Kokoreç Fiyatları Ne Kadar? Fiyatı Ne Belirler? | Kokology Bursa",
    description:
      "Bursa kokoreç fiyatları neye göre değişir? Porsiyon, malzeme ve sunuma göre kokoreç fiyatını belirleyen etkenler ve Kokology'nin güncel fiyat listesi.",
    h1: "Bursa'da kokoreç fiyatları ne kadar?",
    ozet:
      "Kokoreç fiyatını asıl belirleyen şey ne — porsiyon mu, malzeme mi? Bursa'da fiyata bakarken nelere dikkat etmeli.",
    tarih: "2026-09-01",
    etiket: "Fiyat rehberi",
    okumaDakika: 4,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-10.jpg",
    alt: "Kokology kokoreç ekmek arası, ahşap tezgahta servis anı — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin:
          "Bursa'da kokoreç arayan biri için ilk soru genelde fiyat oluyor. Ama tek bir \"bursa kokoreç fiyatı\" yok — aynı şehirde, hatta aynı sokakta bile fiyat ciddi şekilde değişebiliyor. Sebebi rastgele değil; birkaç somut etken kokorecin fiyatını belirliyor.",
      },
      { tip: "baslik", metin: "Kokoreç fiyatını ne belirler?" },
      {
        tip: "liste",
        ogeler: [
          "Porsiyon miktarı — çeyrekten tama, şişten kesilen parçanın uzunluğu doğrudan fiyata yansır.",
          "Malzeme — uykuluk (timus bezi) eklenen kokoreç, daha zengin dokusu yüzünden standart kokoreçten pahalıdır.",
          "Pişirme süresi ve yöntemi — odun veya kömürle saatlerce çevrilen bir ürün, hızlı pişirilenden maliyetlice farklıdır.",
          "Sunum — ekmek arası mı, porsiyon tabağı mı olduğu; porsiyon genelde yanına gelen ekler (turşu, salata) yüzünden biraz daha yüksek fiyatlanır.",
          "Lokasyon — cadde üzeri, oturma alanlı bir mekânın işletme maliyeti, tezgah üstü satıştan farklıdır.",
        ],
      },
      { tip: "baslik", metin: "Bursa'da kokoreç fiyatları hangi aralıkta?" },
      {
        tip: "paragraf",
        metin:
          "Şehir geneli için tek bir rakam vermek yanıltıcı olur — her kokoreçci kendi malzeme ve porsiyon anlayışına göre fiyatlandırıyor. Bunun yerine kendi güncel listemizi somut bir örnek olarak paylaşalım; Nilüfer / Ataevler şubemizde kokoreç şöyle fiyatlanıyor:",
      },
      {
        tip: "liste",
        ogeler: [
          "Çeyrek Kokoreç — 230 ₺",
          "Yarım Kokoreç — 380 ₺",
          "Üç Çeyrek Kokoreç — 580 ₺",
          "Tam Kokoreç — 740 ₺",
          "Porsiyon Kokoreç — 800 ₺",
          "Yarım Atom (uykuluklu) — 650 ₺",
          "Special Atom (uykuluklu) — 1200 ₺",
        ],
      },
      { tip: "baslik", metin: "Ucuz kokoreç her zaman kötü müdür?" },
      {
        tip: "paragraf",
        metin:
          "Hayır — ama fiyatın arkasında ne olduğunu bilmek önemli. Düşük fiyat bazen ince porsiyondan, bazen de gerçekten sade bir işletme modelinden gelir; bunun kendisi bir sorun değil. Asıl dikkat edilmesi gereken şeffaflık: ateşin görünür olması, kokorecin sipariş anında doğranması, baharatın önceden değil son anda eklenmesi. Fiyat tek başına bir kalite göstergesi değil, ama bu şeffaflığın olduğu yerde fiyat da genelde açık ve tutarlıdır.",
      },
      {
        tip: "not",
        metin:
          "Yukarıdaki fiyatlar Kokology Nilüfer / Ataevler şubemiz için 1 Eylül 2026 itibariyledir. Güncel liste her zaman menü sayfamızda.",
      },
      {
        tip: "alinti",
        metin: "Kokoreçte fiyat sorulur ama asıl soru neyin karşılığı olduğu.",
      },
    ],
    ilgili: [
      { href: "/menu/kokorec", label: "Güncel kokoreç fiyatları" },
      { href: "/menu", label: "Tüm menü ve fiyatlar" },
    ],
  },

  {
    slug: "ilk-kez-kokorec-yiyeceklere-rehber",
    title: "İlk Kez Kokoreç Yiyeceklere Rehber | Kokology Bursa",
    description: "Kokoreç kokar mı, acı mı, ilk seferde ne kadar almalı? Daha önce hiç kokoreç yememiş biri için ne isteyeceğini bilerek sipariş verme rehberi.",
    h1: "İlk kez kokoreç yiyeceklere rehber",
    ozet: "Merak var ama tereddüt de var: kokorecin kokusu, acısı, porsiyonu ve ilk siparişte tam olarak ne istemek gerektiği.",
    tarih: "2026-09-16",
    etiket: "Sipariş rehberi",
    okumaDakika: 5,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-06.jpg",
    alt: "Kokology kokoreç ekmek arası, sipariş anında doğranmış — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Kokoreç Türkiye'nin en çok tüketilen sokak lezzetlerinden biri, ama aynı zamanda en çok tereddüt edileni. Hiç denememiş birinin aklındaki sorular hep aynı: neyden yapılıyor, kokar mı, acı mı, ne kadar yemeliyim. Cevaplar sanıldığından basit.",
      },
      {
        tip: "baslik",
        metin: "Önce ne olduğunu bilmek",
      },
      {
        tip: "paragraf",
        metin: "Kokoreç, kuzu bağırsağının iç organların etrafına sıkıca sarılıp şişe geçirilmesi ve ateşin üstünde saatlerce çevrilerek pişirilmesidir. Yani tanımadığınız bir malzeme değil, tanımadığınız bir hazırlık yöntemi. Bağırsak burada bir kılıf görevi görür: içteki eti kurumaktan korur, dışta ise ateşle temas edip çıtır bir yüzey oluşturur.",
      },
      {
        tip: "baslik",
        metin: "Kokar mı?",
      },
      {
        tip: "paragraf",
        metin: "İyi temizlenmiş ve doğru pişmiş kokoreç kokmaz. Tereddüdün kaynağı genelde temizliği eksik ya da ateşten uzakta bekletilmiş üründür. Bunu dışarıdan anlamanın en pratik yolu ocağı görebilmektir: kokorecin nerede, ne kadar süredir çevrildiğini görüyorsanız tahmin yürütmenize gerek kalmaz. Bizde ocak salonun içinde, açıkta duruyor — pişirme masaların önünde oluyor.",
      },
      {
        tip: "baslik",
        metin: "Acı mı?",
      },
      {
        tip: "paragraf",
        metin: "Kokoreç acılı da yenir, acısız da. Baharat pişerken değil, kokoreç doğrandıktan sonra son anda ekleniyor; yani acı tamamen sizin tercihiniz. Sipariş verirken \"acısız\" ya da \"az acılı\" demek yeterli. İlk denemede acısız veya az acılıyla başlamak, ürünün kendi tadını anlamak açısından daha doğru — sonrasında acıyı artırmak kolay.",
      },
      {
        tip: "baslik",
        metin: "İlk seferde ne kadar almalı?",
      },
      {
        tip: "paragraf",
        metin: "En yaygın hata, sevip sevmeyeceğinden emin olmadan büyük porsiyon almak. Kokoreçte porsiyon, şişten kesilen parçanın uzunluğuyla ölçülür:",
      },
      {
        tip: "liste",
        ogeler: [
          "Çeyrek — 230 ₺. İlk deneme için doğru boy; ekmek arası olarak tek kişilik.",
          "Yarım — 380 ₺. Daha önce yediyseniz ya da aç geldiyseniz.",
          "Üç çeyrek (580 ₺) ve tam (740 ₺) — paylaşmak, sofraya koymak için.",
          "Uykuluklu Yarım Atom (650 ₺) ve Special Atom (1200 ₺) — daha yumuşak, daha zengin dokulu; ama ilk deneme için gerekmez.",
        ],
      },
      {
        tip: "not",
        metin: "Çeyrek, yarım, tam gibi terimler kafa karıştırıyorsa bunları ayrıntılı anlattığımız ayrı bir yazı var: \"Çeyrek, yarım, tam kokoreç ne demek?\"",
      },
      {
        tip: "baslik",
        metin: "Ekmek arası mı, porsiyon mu?",
      },
      {
        tip: "paragraf",
        metin: "Ekmek arası kokorecin klasik ve pratik hali; ayaküstü de yenir, masada da. Porsiyon (800 ₺) ise kokorecin tabakta, yanında ekleriyle gelmesi demek. İlk kez deneyen biri için ekmek arası daha tanıdık bir giriş: ekmek tadı dengeliyor, porsiyon kararı ise ikinci ziyarete kalabilir.",
      },
      {
        tip: "baslik",
        metin: "Yanına ne alınır?",
      },
      {
        tip: "paragraf",
        metin: "Geleneksel eşlikçiler ayran ve şalgam. Ayran yağı keser ve baharatı yumuşatır; şalgam ise keskinliği artırır, acılı sevenlerin tercihi. Turşu suyu da aynı işi görür. İlk denemede ayranla gitmek en güvenli seçim.",
      },
      {
        tip: "baslik",
        metin: "Ya sevmezsem?",
      },
      {
        tip: "paragraf",
        metin: "Olabilir, herkesin sevmesi gerekmiyor. Aynı ocaktan köfte ve sucuk ekmek de çıkıyor; ayrıca midye dolma, tavuklu pilav, kokoreçli pilav ve 300 gramlık ızgara bonfileli Sporcu Pilav var. Yani kalabalık gelip içinizden sadece bir kişi kokoreç denemek istese bile sofrada kimse aç kalmıyor — bu, kokoreci ilk kez deneyecekler için baskıyı da azaltıyor.",
      },
      {
        tip: "alinti",
        metin: "Kokoreç zor bir yemek değil; sadece tanıdık olmayan bir yemek.",
      },
      {
        tip: "not",
        metin: "Fiyatlar Kokology Nilüfer / Ataevler için 16 Eylül 2026 itibariyledir. Güncel liste her zaman menü sayfamızda.",
      },
    ],
    ilgili: [
      {
        href: "/menu/kokorec",
        label: "Kokoreç porsiyonları ve fiyatları",
      },
      {
        href: "/blog/kokorec-nedir-nasil-yapilir",
        label: "Kokoreç nedir, nasıl yapılır?",
      },
    ],
  },
  {
    slug: "nilufer-ataevlerde-ne-yenir",
    title: "Nilüfer ve Ataevler'de Ne Yenir? | Kokology Bursa",
    description: "Bursa Nilüfer ve Ataevler'de yemek arayanlar için semt rehberi: saate ve kalabalığa göre ne yenir, otopark, oturma ve ayaküstü seçenekleri.",
    h1: "Nilüfer ve Ataevler'de ne yenir?",
    ozet: "Geniş bir ilçede yemek seçmek zordur. Saate, kalabalığa ve acelenize göre Ataevler tarafında ne yapılır.",
    tarih: "2026-09-16",
    etiket: "Bursa rehberi",
    okumaDakika: 4,
    image: "/images/mekan/cadde-ataevler-avm-kokology-bursa-nilufer-konum.jpg",
    alt: "Cadde Ataevler dış görünümü — Kokology'nin bulunduğu konum, Bursa Nilüfer",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Nilüfer, Bursa'nın en geniş ilçelerinden biri: Görükle'den Özlüce'ye, Beşevler'den Ataevler'e uzanan bir alan. Bu yüzden \"Nilüfer'de ne yenir\" sorusunun tek bir cevabı yok — soruyu soranın ilçenin neresinde olduğu ve saatin kaç olduğu cevabı baştan değiştiriyor.",
      },
      {
        tip: "baslik",
        metin: "Önce soruyu daraltın",
      },
      {
        tip: "liste",
        ogeler: [
          "Saat kaç? Öğle arasıysa hızlı ve ayaküstü bir şey; akşamsa oturulacak bir yer aranır.",
          "Kaç kişisiniz? Tek kişilik bir ekmek arası ile paylaşılacak bir sofra aynı mekânda çözülmeyebilir.",
          "Arabayla mısınız? Nilüfer'de park meselesi, mekân seçiminin yarısıdır.",
          "Ne kadar geç? Gece yarısından sonra açık kalan yer sayısı ciddi şekilde düşer.",
        ],
      },
      {
        tip: "baslik",
        metin: "Ataevler tarafı",
      },
      {
        tip: "paragraf",
        metin: "Ataevler, Nilüfer'in oturmuş konut semtlerinden biri. Yılmaz Akkılıç Caddesi üzerindeki Cadde Ataevler, semtin yeme-içme tarafının toplandığı noktalardan; hem açık hem kapalı otoparkı ücretsiz olduğu için araçla gelenin park derdi olmuyor. Ataevler'in avantajı Beşevler ve Özlüce'ye yakın kalması, dezavantajı ise semtte gece geç saate kadar açık kalan yer sayısının sınırlı olması.",
      },
      {
        tip: "baslik",
        metin: "Kokology nerede?",
      },
      {
        tip: "paragraf",
        metin: "Yılmaz Akkılıç Cd. No:18/A — Cadde Ataevler'in içinde, cam cepheli dükkânız. Her gün 11.00'den gece 03.00'e kadar ocak yanıyor. İçeride sedirli oturma alanı ve açık hava bölümü var; ücretsiz Wi-Fi ve çocuklar için oyun alanı mevcut.",
      },
      {
        tip: "paragraf",
        metin: "Menüde odun ateşinde çevrilen kokorecin yanı sıra köfte, sucuk ekmek, midye dolma, tavuklu pilav, kokoreçli pilav ve 300 gramlık ızgara bonfileli Sporcu Pilav var. Yani sofrada sakatat yemeyen biri olsa da sorun çıkmıyor.",
      },
      {
        tip: "baslik",
        metin: "Duruma göre ne yapılır",
      },
      {
        tip: "liste",
        ogeler: [
          "Öğle arası, acele var → çeyrek köfte (200 ₺) veya çeyrek kokoreç (230 ₺) ekmek arası, ayaküstü alıp gidin.",
          "Akşam, oturmalı → porsiyon kokoreç ya da köfte, yanına 10'luk midye; sedirli iç alan veya açık hava bölümü.",
          "Çocuklu aile → oyun alanı var; akşamın erken saatleri daha sakin geçiyor.",
          "Kalabalık grup → normal ziyaretlerde rezervasyon gerekmiyor, ama kalabalık grup için önceden aramak iyi olur: 0531 715 11 95.",
          "Gece geç → her gün 03.00'e kadar açığız; ocak kapanışa kadar yanıyor.",
          "Eve götürmek → paket alabilir, şişte pişmiş kokoreci dilim dilim ya da kilo hesabıyla da alabilirsiniz.",
        ],
      },
      {
        tip: "baslik",
        metin: "Ulaşım ve park",
      },
      {
        tip: "paragraf",
        metin: "Cadde Ataevler içindeki otopark hem açık hem kapalı ve ücretsiz; gece de park sorunu olmuyor. Ödemede nakit, kredi ve banka kartları geçiyor; yemek kartlarından Sodexo, Multinet, Ticket, Setcard, Metropol ve Edenred kullanılabiliyor.",
      },
      {
        tip: "not",
        metin: "Çalışma saatleri ve fiyatlar 16 Eylül 2026 itibariyledir. Yol tarifi ve güncel saatler için konum sayfamıza bakabilirsiniz.",
      },
    ],
    ilgili: [
      {
        href: "/bul-bizi",
        label: "Adres, yol tarifi ve çalışma saatleri",
      },
      {
        href: "/menu",
        label: "Menü ve fiyatlar",
      },
    ],
  },
  {
    slug: "kokorec-mi-kofte-mi-sucuk-mu",
    title: "Kokoreç mi, Köfte mi, Sucuk mu? Ekmek Arası Rehberi | Kokology Bursa",
    description: "Kokoreç, köfte ve sucuk ekmek arasındaki fark ne? Fiyat, doyuruculuk ve kime hangisi uyar — kalabalık sofrada ne ısmarlanır?",
    h1: "Kokoreç mi, köfte mi, sucuk mu?",
    ozet: "Aynı ocaktan çıkan üç ekmek arası: farkları, fiyatları ve kalabalık gelenin \"herkese ne alsam\" sorusunun cevabı.",
    tarih: "2026-09-16",
    etiket: "Sipariş rehberi",
    okumaDakika: 4,
    image: "/images/urun/kokology-kofte-ekmek-arasi-bursa-nilufer-02.jpg",
    alt: "Kokology köfte ekmek arası — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Tezgâhın önünde en çok duraksatan an bu: üç seçenek var, üçü de ekmek arası, üçü de aynı ocaktan çıkıyor. Fark yalnızca tat tercihinden ibaret değil — doyuruculuk, hız, fiyat ve kiminle geldiğiniz de kararın içinde.",
      },
      {
        tip: "baslik",
        metin: "Kokoreç",
      },
      {
        tip: "paragraf",
        metin: "Şişte saatlerce çevrilen, sipariş anında doğranıp baharatlanan ürün. Üçünün arasında tadı en belirgin, en karakterli olanı; sevenler tam da bu yüzden seviyor. Daha önce hiç yemediyseniz çeyrekle başlamak mantıklı, acı miktarını da siz söylüyorsunuz.",
      },
      {
        tip: "liste",
        ogeler: [
          "Çeyrek — 230 ₺",
          "Yarım — 380 ₺",
          "Üç çeyrek — 580 ₺",
          "Tam — 740 ₺",
          "Porsiyon — 800 ₺",
        ],
      },
      {
        tip: "baslik",
        metin: "Köfte",
      },
      {
        tip: "paragraf",
        metin: "En tanıdık ve en az tereddüt yaratan seçenek. Sakatat yemeyen ya da sofrada \"garanti\" bir şey isteyen için doğru cevap genelde bu. Izgarada pişiyor; ekmek arası da olur, tabakta porsiyon da.",
      },
      {
        tip: "liste",
        ogeler: [
          "Çeyrek — 200 ₺",
          "Yarım — 320 ₺",
          "Porsiyon — 500 ₺",
        ],
      },
      {
        tip: "baslik",
        metin: "Sucuk",
      },
      {
        tip: "paragraf",
        metin: "Üçünün en hızlı hazırlananı. Sucuk kendi baharatını taşıdığı için yanına fazla ek istemez; daha tanıdık, kahvaltıya yakın bir tat arayan için uygun. Acelesi olanın ya da çok ağır bir şey istemeyenin seçeneği.",
      },
      {
        tip: "liste",
        ogeler: [
          "Çeyrek — 220 ₺",
          "Yarım — 350 ₺",
        ],
      },
      {
        tip: "baslik",
        metin: "Hangisi kime?",
      },
      {
        tip: "liste",
        ogeler: [
          "İlk kez kokoreç deneyecek → çeyrek kokoreç, az acılı.",
          "Sakatat yemeyen → köfte.",
          "Acelesi olan → sucuk ekmek.",
          "Aç gelen → yarım kokoreç ya da porsiyon köfte.",
          "Oturup paylaşacak olan → üç çeyrek veya tam kokoreç, yanına midye.",
        ],
      },
      {
        tip: "baslik",
        metin: "Kalabalık geldiyseniz",
      },
      {
        tip: "paragraf",
        metin: "En işe yarayan yöntem herkese ayrı ekmek arası almak değil, ortaya koymak. Bir tam kokoreç (740 ₺) sofrada paylaşılırken yanına bir porsiyon köfte (500 ₺) ve 10'luk midye (250 ₺) koymak, farklı damak zevklerini tek masada çözüyor. Midye adet olarak da satılıyor (25 ₺); kalabalık sofralar için 50 adetlik kova (1150 ₺) var.",
      },
      {
        tip: "baslik",
        metin: "Hiçbiri olmazsa: pilavlar",
      },
      {
        tip: "paragraf",
        metin: "Ekmek arası istemeyen ya da daha doyurucu bir tabak arayan için üç pilav seçeneği var:",
      },
      {
        tip: "liste",
        ogeler: [
          "Tavuklu Pilav — 200 ₺",
          "Sporcu Pilav (300 gr ızgara bonfile) — 300 ₺",
          "Kokoreçli Pilav — 470 ₺",
        ],
      },
      {
        tip: "baslik",
        metin: "Yanına ne içilir?",
      },
      {
        tip: "paragraf",
        metin: "Üçünde de klasik eşlik ayran, şalgam ve turşu suyu. Kokoreçte ayran baharatı yumuşatır, şalgam keskinliği artırır; köfte ve sucukta ise gazoz da sık tercih ediliyor. Hangi içeceğin neden gittiğini ayrı bir yazıda anlattık.",
      },
      {
        tip: "not",
        metin: "Fiyatlar Kokology Nilüfer / Ataevler için 16 Eylül 2026 itibariyledir. Güncel liste her zaman menü sayfamızda.",
      },
    ],
    ilgili: [
      {
        href: "/menu",
        label: "Tüm menü ve fiyatlar",
      },
      {
        href: "/blog/kokorec-yanina-ne-icilir",
        label: "Kokoreç yanına ne içilir?",
      },
    ],
  },

  {
    slug: "evde-kokorec-nasil-pisirilir",
    title: "Evde Kokoreç Nasıl Pişirilir? Hazır ve Dondurulmuş | Kokology Bursa",
    description: "Hazır, dondurulmuş ya da çiğ kokoreci evde tavada ve fırında nasıl pişirirsiniz? Çözdürme, pişirme, baharat ve ekmek için pratik rehber.",
    h1: "Evde kokoreç nasıl pişirilir?",
    ozet: "Hazır, dondurulmuş ya da çiğ: elinizdeki kokoreci tavada ve fırında doğru pişirmenin yolları ve evde neyin eksik kalacağı.",
    tarih: "2026-10-05",
    etiket: "Merak edilenler",
    okumaDakika: 5,
    image: "/images/urun/kokology-kokorec-porsiyon-bursa-nilufer-06.jpg",
    alt: "Kokology porsiyon kokoreç, doğranmış ve baharatlanmış — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Kokoreç aslında evde yapılmak için icat edilmiş bir yemek değil. Saatlerce dönen bir şiş ve sürekli beslenen bir ateş ister; mutfakta ikisi de yok. Ama market reyonunda hazır ve dondurulmuş kokoreç, kasapta da çiğ kokoreç bulunuyor ve evde gayet yenir bir sonuç almak mümkün. Önemli olan elinizdeki ürünün hangisi olduğunu bilmek, çünkü üçü üç ayrı iş."
      },
      {
        tip: "baslik",
        metin: "Önce: elinizdeki kokoreç hangisi?"
      },
      {
        tip: "liste",
        ogeler: [
          "Hazır (pişmiş) kokoreç — üretimde pişirilmiş, vakumlu ya da soğuk zincirde satılır. Sizin işiniz ısıtmak ve kızartmak.",
          "Dondurulmuş kokoreç — pişmiş de olabilir, çiğ de. Paketin üzerinde hangisi olduğu yazar; bunu okumadan pişirmeye başlamayın.",
          "Çiğ kokoreç — kasaptan sarılmış hâlde alınır. Gerçek anlamda pişirilmesi gereken tek tür budur ve en uzun süreyi o ister."
        ]
      },
      {
        tip: "not",
        metin: "Kokoreç sakatattan yapılır; çiğ ya da çiğ-dondurulmuş üründe içinin tamamen pişmesi şarttır. Üreticinin pakette yazdığı süre ve yöntem her zaman bu yazıdaki genel önerilerden önce gelir."
      },
      {
        tip: "baslik",
        metin: "Dondurulmuş kokoreç nasıl çözdürülür?"
      },
      {
        tip: "paragraf",
        metin: "En güvenli yol, pişirmeden önceki akşam buzdolabının alt rafına almak. Tezgâhta oda sıcaklığında saatlerce bekletmek dışı ılınıp içi donukken bakteriye zaman tanır. Çözülen kokoreci tekrar dondurmayın; çözdüyseniz o gün pişirin."
      },
      {
        tip: "baslik",
        metin: "Tavada kokoreç nasıl yapılır?"
      },
      {
        tip: "paragraf",
        metin: "Evde en çok kullanılan ve en iyi sonuç veren yöntem tava. Kokoreç kendi yağını bıraktığı için ekstra yağa çoğu zaman gerek yoktur."
      },
      {
        tip: "liste",
        ogeler: [
          "Kokoreci küçük parçalara doğrayın. Bütün hâlde tavaya koymak dışı yakar, içi geç ısınır.",
          "Tavayı orta ateşte iyice ısıtın, kokoreci yayarak koyun; üst üste yığmayın.",
          "Ara ara çevirerek kendi yağında pişirin. Kenarlar kızarıp hafif çıtırlaşınca kıvamındadır.",
          "Çiğ kokoreçte acele etmeyin: dışı kızardığı hâlde içi pembe kalan parça varsa ateşi kısıp kapağı kapatın, birkaç dakika daha pişirin.",
          "Fazla yağı kâğıt havluya alın ya da tavanın kenarına toplayıp ayırın."
        ]
      },
      {
        tip: "baslik",
        metin: "Fırında kokoreç nasıl yapılır?"
      },
      {
        tip: "paragraf",
        metin: "Fırın daha az emek ister ama kokoreç tavadaki kadar çıtır olmaz. Bütün ya da büyük parça hâlindeki kokoreci önceden ısıtılmış fırında, yağının akabileceği bir ızgara teli üstünde ya da altına tepsi konmuş şekilde pişirin. Arada bir çevirin. Fırından çıkınca doğrayıp birkaç dakika sıcak tavada çevirmek, kenarları ocaktaki kokorece en çok yaklaştıran adımdır."
      },
      {
        tip: "baslik",
        metin: "Kokorece hangi baharat atılır?"
      },
      {
        tip: "paragraf",
        metin: "Klasik ikili kekik ve pul biberdir. Bunlara tuz, karabiber ve isteğe göre çok az kimyon eklenir. Asıl püf noktası zamanlama: baharatı pişirme başında değil, kokoreç doğranıp tavadan alınırken ekleyin. Kekik ve pul biber uzun süre ateş gördüğünde kokusunu kaybeder, hatta acılaşır."
      },
      {
        tip: "paragraf",
        metin: "Sebzeli kokoreç isteyenler için domates ve sivri biber de son dakikada aynı tavaya girebilir; yalnız sebzenin suyu kokorecin çıtırlığını alır, bu yüzden en sona bırakın."
      },
      {
        tip: "baslik",
        metin: "Ekmek: işin yarısı"
      },
      {
        tip: "paragraf",
        metin: "Soğuk ekmek kokorecin yağını emmez, lokma dağılır. Ekmeği ikiye bölüp iç yüzünü kokorecin kaldığı tavaya birkaç saniye bastırın; hem ısınır hem kokorecin yağını alır. Yanına ayran ya da acılı şalgam iyi gider."
      },
      {
        tip: "baslik",
        metin: "Evde neyin eksik kalacağını bilmek"
      },
      {
        tip: "paragraf",
        metin: "Evde pişen kokoreç doyurur, ama ocakta dönen kokorecin dışındaki karamelize kabuğu ve isli kokuyu vermez. Bunu sağlayan şey saatlerce çevrilen şiş ve ateşle kurulan mesafe; tavada taklit edilemiyor. Bizde kokoreç odun ateşinde, salonun içindeki açık ocakta dönüyor ve siparişte doğranıyor. Evde canınız çektiyse ama uğraşmak istemiyorsanız paket servisimiz de var."
      },
      {
        tip: "alinti",
        metin: "Tava kokoreci ısıtır; ateş kokoreci pişirir."
      }
    ],
    ilgili: [
      {
        href: "/blog/kokorec-nedir-nasil-yapilir",
        label: "Kokoreç nedir, neyden yapılır?"
      },
      {
        href: "/menu/kokorec",
        label: "Güncel kokoreç fiyatları"
      },
      {
        href: "/blog/kokorec-yanina-ne-icilir",
        label: "Kokoreç yanına ne içilir?"
      }
    ]
  },

  {
    slug: "tavuk-kokorec-mantar-kokorec-nedir",
    title: "Tavuk Kokoreç ve Mantar Kokoreç Nedir? | Kokology Bursa",
    description: "Tavuk kokoreç ve mantar kokoreç neyden yapılır, gerçek kokoreçle farkı ne? Sakatat yemeyenler için kokoreç usulü alternatifler ve neyi kaçırdıkları.",
    h1: "Tavuk kokoreç ve mantar kokoreç nedir?",
    ozet: "Adında kokoreç geçen ama kokoreç olmayan iki popüler tarif: neyden yapılıyorlar, neyi taklit ediyorlar ve gerçeğinden farkları ne.",
    tarih: "2026-10-05",
    etiket: "Merak edilenler",
    okumaDakika: 4,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-10.jpg",
    alt: "Kokology kuzu kokoreç ekmek arası, kekik ve pul biberle — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Kokoreç sevenlerin sayısı kadar, kokorecin tadını sevip malzemesine mesafeli duranların sayısı da kalabalık. Tavuk kokoreç ve mantar kokoreç bu boşluktan doğdu: ikisi de kokorecin baharatını, doğrama biçimini ve ekmek arası sunumunu ödünç alıyor, ama kuzu bağırsağını kullanmıyor."
      },
      {
        tip: "baslik",
        metin: "Önce gerçek kokoreç: neyden yapılır?"
      },
      {
        tip: "paragraf",
        metin: "Klasik kokoreç kuzu bağırsağının, kuzu iç organlarının etrafına sıkıca sarılıp şişte, ateşin üstünde saatlerce çevrilerek pişirilmesiyle yapılır. Servis anında doğranır, kekik ve pul biberle sıcak ekmeğe girer. Kokorecin kimliği malzeme kadar bu yöntemden de gelir: şiş, ateş ve doğrama."
      },
      {
        tip: "baslik",
        metin: "Tavuk kokoreç nedir?"
      },
      {
        tip: "paragraf",
        metin: "Tavuk kokoreç adı tek bir tarife verilmiyor. En yaygın ev versiyonunda tavuk eti (çoğunlukla but) ve bazen tavuk ciğeri küçük küçük doğranıp tavada kızartılır, sonra kokoreç gibi kekik, pul biber, domates ve biberle karıştırılıp ekmeğe konur. Bazı yerlerde ise tavuk bağırsağıyla, şişe sarılarak yapılan versiyonlar da tavuk kokoreç olarak satılır."
      },
      {
        tip: "paragraf",
        metin: "Doku açısından tavuk kokoreç daha hafif ve daha kurudur; kuzu kokorecin yağlı, çıtır kenarlı ve yumuşak içli yapısı yoktur. Kokoreç tadına yakınlığı büyük ölçüde baharata ve tavada ne kadar kızartıldığına bağlıdır."
      },
      {
        tip: "baslik",
        metin: "Mantar kokoreç nedir?"
      },
      {
        tip: "paragraf",
        metin: "Mantar kokoreç ya da mantardan kokoreç, genellikle istiridye mantarıyla yapılan etsiz bir tariftir. Mantar ince şeritler hâlinde doğranır, suyunu çekip kenarları kızarana kadar yüksek ateşte pişirilir, sonra kokoreç baharatıyla ekmeğe konur. İstiridye mantarının lifli yapısı doğranmış kokorecin görüntüsünü şaşırtıcı biçimde andırır; bu yüzden yalancı kokoreç diye de anılır."
      },
      {
        tip: "paragraf",
        metin: "Vejetaryenler ve sakatat yemeyenler için iyi bir seçenek. Ama tadı kokoreç değil, kokoreç baharatıyla yapılmış mantardır; beklentiyi buna göre kurmak gerekir."
      },
      {
        tip: "baslik",
        metin: "Kısaca farkları"
      },
      {
        tip: "liste",
        ogeler: [
          "Kuzu kokoreç — kuzu bağırsağı ve iç organlar, şişte ateşte pişer; yağlı, çıtır kenarlı, yoğun tatlı.",
          "Tavuk kokoreç — çoğunlukla tavuk eti veya ciğeri, tavada pişer; daha hafif, daha kuru.",
          "Mantar kokoreç — istiridye mantarı, tavada pişer; etsiz, görüntüsü benzer, tadı mantar.",
          "Ortak noktaları — kekik, pul biber ve sıcak ekmek. Kokorecin tadının bir kısmı zaten buradan gelir."
        ]
      },
      {
        tip: "baslik",
        metin: "Kokoreç yemiyorsanız bizde ne var?"
      },
      {
        tip: "paragraf",
        metin: "Bizim ocakta yalnızca klasik kuzu kokoreç dönüyor; tavuk ya da mantar kokoreç yapmıyoruz. Ama sofraya kokoreç yemeyen biri de geliyorsa menüde köfte, sucuk ekmek, midye dolma ve tavuklu pilav var. Kokoreci merak edip çekinenler için de en doğru başlangıç çeyrek porsiyon: küçük bir ekmek arası, karar vermeye yeter."
      },
      {
        tip: "alinti",
        metin: "Baharatı taklit etmek kolay; ateşi taklit etmek zor."
      }
    ],
    ilgili: [
      {
        href: "/blog/ilk-kez-kokorec-yiyeceklere-rehber",
        label: "İlk kez kokoreç yiyeceklere rehber"
      },
      {
        href: "/blog/kokorec-mi-kofte-mi-sucuk-mu",
        label: "Kokoreç mi, köfte mi, sucuk mu?"
      },
      {
        href: "/menu",
        label: "Tüm menü ve fiyatlar"
      }
    ]
  },

  {
    slug: "midye-dolma-neyden-yapilir-zararli-mi",
    title: "Midye Dolma Neyden Yapılır, Zararlı mı? | Kokology Bursa",
    description: "Midye dolma neyden yapılır, zararlı mı, hangi aylarda yenir? Taze midyeyi bayatından ayırmanın yolları ve kimlerin dikkat etmesi gerektiği.",
    h1: "Midye dolma neyden yapılır, zararlı mı?",
    ozet: "İçinde ne var, ne zaman risklidir, taze midye nasıl anlaşılır ve aylarla ilgili o meşhur kural gerçekten doğru mu.",
    tarih: "2026-10-05",
    etiket: "Merak edilenler",
    okumaDakika: 5,
    image: "/images/urun/kokology-midye-dolma-bursa-nilufer-04.jpg",
    alt: "Kokology midye dolma tabağı, limon dilimleri ile — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Midye dolma, kokorecin yanında en çok anılan sokak lezzeti. Sevenler tanesini saymadan yer, sevmeyenlerin aklında ise hep aynı soru vardır: güvenli mi? Cevap midyenin kendisinde değil, nereden geldiğinde ve nasıl saklandığında."
      },
      {
        tip: "baslik",
        metin: "Midye dolma neyden yapılır?"
      },
      {
        tip: "paragraf",
        metin: "Temeli kara midyedir. Midye kabuğundan ayrılmadan temizlenir, kabuğu aralanır ve içi baharatlı pirinç harcıyla doldurulur. Harçta genellikle şunlar bulunur:"
      },
      {
        tip: "liste",
        ogeler: [
          "Pirinç ve kavrulmuş soğan",
          "Zeytinyağı ya da sıvı yağ",
          "Yenibahar, tarçın, karabiber; bazı tariflerde biraz salça",
          "Bazı ustalarda kuş üzümü ve çam fıstığı"
        ]
      },
      {
        tip: "paragraf",
        metin: "Doldurulan midyeler sıkıca dizilip buharda ya da az suyla pişirilir. Pirinç midyenin suyunu çekerek pişer; midye dolmanın kendine has tadı da buradan gelir. Servis limonla yapılır, limon tadı keskinleştirir."
      },
      {
        tip: "baslik",
        metin: "Midye zararlı mı?"
      },
      {
        tip: "paragraf",
        metin: "Midye kendi başına besleyici bir deniz ürünüdür; protein, B12 vitamini ve demir açısından zengin olduğu genel olarak bilinir. Riski yaratan şey besin değeri değil, kaynak ve saklama koşullarıdır."
      },
      {
        tip: "liste",
        ogeler: [
          "Kaynak: Midye suyu süzerek beslenir; kirli sulardan toplanan midye o sudaki mikropları da taşıyabilir. Bu yüzden denetimli, kayıtlı üretimden gelen midye tercih edilmeli.",
          "Bekleme: Pişmiş midye dolma uzun süre sıcakta kalmamalı. Tezgâhta saatlerce açıkta duran midye, ne kadar iyi yapılmış olursa olsun risklidir.",
          "Alerji: Kabuklu deniz ürünü alerjisi olanlar midye dolmadan tamamen uzak durmalı; az miktar da tepki verebilir.",
          "Hassas gruplar: Hamileler, bağışıklığı zayıf olanlar ve küçük çocuklar için deniz ürünleri konusunda doktor görüşü almak doğru olur."
        ]
      },
      {
        tip: "not",
        metin: "Bu yazı genel bilgi içindir, tıbbi tavsiye değildir. Sağlık durumunuzla ilgili bir soru varsa doktorunuza danışın."
      },
      {
        tip: "baslik",
        metin: "Taze midye dolma nasıl anlaşılır?"
      },
      {
        tip: "liste",
        ogeler: [
          "Kokusu deniz kokar, ekşi ya da keskin değildir.",
          "Midye dolgun ve parlaktır; büzüşmüş, kurumuş görünmez.",
          "Pirinç tane tanedir; sulanmış ya da hamurlaşmış değildir.",
          "Kabuk içi nemlidir, kenarları kurumamıştır.",
          "Tadında en ufak bir ekşilik hissederseniz yemeye devam etmeyin."
        ]
      },
      {
        tip: "baslik",
        metin: "\"İçinde r harfi olmayan aylarda midye yenmez\" doğru mu?"
      },
      {
        tip: "paragraf",
        metin: "Eski bir halk kuralı: mayıs, haziran, temmuz ve ağustosta midye yenmez. Kuralın bir mantığı var: sıcak aylarda deniz suyu ısınır, bazı dönemlerde alg patlamaları görülür ve pişmiş midyenin sıcakta bozulma hızı artar. Ama bugün belirleyici olan takvim değil, üretimin denetimi ve soğuk zincir. Yazın da güvenilir yerden, bekletilmeden satılan midye yenebilir; kışın bile tezgâhta saatlerce bekleyen midye yenmemelidir."
      },
      {
        tip: "baslik",
        metin: "Kokoreçle midye dolma birlikte gider mi?"
      },
      {
        tip: "paragraf",
        metin: "Gece sofrasının klasik ikilisi. Kokoreç yağlı ve baharatlı, midye dolma ise limonla hafif ve ferah; biri diğerinin ağırlığını dengeliyor. Bizde midye dolma limonla geliyor: tanesi 25 ₺, 10'lu tabak 250 ₺, kalabalık sofralar için 50'lik kova 1150 ₺. Güncel fiyatlar her zaman menü sayfamızda."
      },
      {
        tip: "alinti",
        metin: "İyi midyeyi limon güzelleştirir; kötü midyeyi limon kurtarmaz."
      }
    ],
    ilgili: [
      {
        href: "/menu/midye",
        label: "Midye dolma fiyatları"
      },
      {
        href: "/blog/nilufer-ataevler-gece-acik-kokorec",
        label: "Ataevler'de gece açık kokoreç"
      },
      {
        href: "/menu",
        label: "Tüm menü ve fiyatlar"
      }
    ]
  },

  {
    slug: "uykuluk-nedir-uykuluklu-kokorec",
    title: "Uykuluk Nedir? Uykuluklu Kokoreç Neden Pahalı? | Kokology Bursa",
    description: "Uykuluk nedir, hayvanın neresidir, tadı nasıldır? Uykuluklu kokorecin normal kokoreçten farkı ve neden daha pahalı olduğu, kısa ve net.",
    h1: "Uykuluk nedir? Uykuluklu kokoreç neden ayrı bir kalem?",
    ozet: "Uykuluk hayvanın neresi, tadı neye benzer, kokorece girince ne değişir? Menüde neden ayrı ve neden pahalı durduğunun cevabı.",
    tarih: "2026-10-22",
    etiket: "Merak edilenler",
    okumaDakika: 4,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-03.jpg",
    alt: "Kokology uykuluklu kokoreç ekmek arası, kekik ve pul biberle — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Uykuluk, genç hayvanların boğaz ve göğüs bölgesinde bulunan timus bezidir. Kuzuda da danada da vardır ama yalnızca hayvan gençken belirgindir; hayvan büyüdükçe küçülür ve neredeyse kaybolur. Kasapta az bulunması, yağlı ve yumuşak dokusu, kokorecin içine girdiğinde tadı belirgin biçimde değiştirmesi onu menülerde ayrı bir kalem yapar."
      },
      {
        tip: "baslik",
        metin: "Uykuluk hayvanın neresi?"
      },
      {
        tip: "paragraf",
        metin: "Timus bezi, genç hayvanın bağışıklık sisteminin gelişiminde görev alan bir organdır. Sofraya gelen kısmı açık renkli, yumuşak ve hafif lobludur. İngilizcede \"sweetbread\" diye geçer ve dünya mutfaklarında da değerli bir sakatat sayılır. Bazı yörelerde pankreasa da uykuluk denir; ama kokoreççide ve kasapta uykuluk dendiğinde kastedilen çoğunlukla timus bezidir."
      },
      {
        tip: "baslik",
        metin: "Tadı nasıldır?"
      },
      {
        tip: "paragraf",
        metin: "Uykuluğun kendine has keskin bir tadı yok; asıl farkı dokusunda. Pişince içi kremamsı ve yumuşak kalır, dışı ise ateşte hafif kabuk bağlar. Ciğer gibi sert ya da böbrek gibi kokulu değildir. Sakatata mesafeli olan birçok kişinin \"bu neymiş\" dediği şey genelde uykuluktur."
      },
      {
        tip: "baslik",
        metin: "Uykuluklu kokoreç nedir?"
      },
      {
        tip: "paragraf",
        metin: "Klasik kokoreçte kuzu bağırsağı, kuzu iç organlarının etrafına sarılır. Uykuluklu kokoreçte bu iç kısma uykuluk da eklenir. Sonuç daha zengin, daha yağlı ve daha yumuşak bir kokoreçtir. Doğrandığında bağırsağın çıtır kenarlarının arasında uykuluğun yumuşak parçaları hissedilir."
      },
      {
        tip: "liste",
        ogeler: [
          "Normal kokoreç: çıtır kenarlı, baharatlı, daha hafif.",
          "Uykuluklu kokoreç: daha yumuşak, daha ağır ve daha doyurucu; tat daha yuvarlak.",
          "İkisi de aynı ocakta, aynı ateşte döner. Fark şişe sarılırken içine ne konduğunda."
        ]
      },
      {
        tip: "baslik",
        metin: "Uykuluk neden pahalı?"
      },
      {
        tip: "paragraf",
        metin: "Çünkü az. Her hayvanda tek bir timus bezi vardır, o da yalnızca hayvan gençken işe yarar büyüklüktedir. Bir şiş uykuluklu kokoreç için gereken uykuluğu toplamak, aynı şişi normal kokoreçle sarmaktan çok daha fazla hayvan demektir. Temizlenmesi de emek ister. Fiyatı belirleyen porsiyonun büyüklüğü değil, içine giren malzemedir."
      },
      {
        tip: "not",
        metin: "Uykuluk da kokoreç gibi sakatattır. Kolesterol ve yağ konusunda dikkat etmesi gerekenler için genel bilgileri \"Kokoreç sağlıklı mı?\" yazımızda topladık; özel bir sağlık durumunuz varsa doktorunuzun önerisi her zaman önce gelir."
      },
      {
        tip: "baslik",
        metin: "Kokology'de uykuluklu kokoreç"
      },
      {
        tip: "paragraf",
        metin: "Menümüzde uykuluklu kokoreç iki boyda var: Special Atom ve onun yarım boyu Yarım Atom. Odun ateşinde dönen şişten siparişte kesilir, tezgâhta doğranır, kekik ve pul biber o an eklenir. Uykuluğu ilk kez deneyecekseniz Yarım Atom iyi bir başlangıç; standart kokoreçle yan yana yerseniz farkı en net o zaman anlarsınız."
      },
      {
        tip: "alinti",
        metin: "Uykuluklu kokoreci bilerek isteyen bilir; bir kez deneyen de bir daha unutmaz."
      }
    ],
    ilgili: [
      {
        href: "/menu/kokorec",
        label: "Special Atom ve güncel kokoreç fiyatları"
      },
      {
        href: "/blog/kokorec-nedir-nasil-yapilir",
        label: "Kokoreç nedir, neyden yapılır?"
      },
      {
        href: "/blog/kokorec-saglikli-mi",
        label: "Kokoreç sağlıklı mı?"
      }
    ]
  },

  {
    slug: "kokorec-hangi-hayvandan-yapilir",
    title: "Kokoreç Hangi Hayvandan Yapılır? Kuzu mu Dana mı? | Kokology Bursa",
    description: "Kokoreç hangi hayvanın neresinden yapılır, kuzu mu dana mı? Kokorecin içinde ne var, besin değeri ve Balkanlardan Anadolu'ya kısa tarihi.",
    h1: "Kokoreç hangi hayvandan yapılır?",
    ozet: "Kuzu mu dana mı, bağırsağın içinde ne var, proteini yüksek mi ve kokoreç nereden geliyor? En çok sorulan sorulara kısa cevaplar.",
    tarih: "2026-10-22",
    etiket: "Temel bilgi",
    okumaDakika: 4,
    image: "/images/mekan/kokology-kokorec-ocagi-mangal-bursa-nilufer.jpg",
    alt: "Kokology kokoreç ocağı, odun ateşinde dönen kuzu kokoreç şişleri — Bursa Nilüfer",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Kısa cevap: kokoreç kuzudan yapılır. Geleneksel kokoreç, kuzu bağırsağının kuzu iç organlarının etrafına sıkıca sarılıp şişte, ateşin üstünde saatlerce çevrilmesiyle hazırlanır. Dana ya da başka bir hayvandan kokoreç yapılmaz demek doğru olmaz ama Türkiye'de kokoreç dendiğinde beklenen şey kuzudur."
      },
      {
        tip: "baslik",
        metin: "Kuzu mu dana mı?"
      },
      {
        tip: "paragraf",
        metin: "Kuzu. Kuzu bağırsağı ince ve yumuşaktır; şişe sarılmaya, uzun süre ateşte dönüp hem kızarıp hem de kurumamaya uygundur. Dana bağırsağı daha kalın ve serttir, kokorecin bilinen çıtır kenarlı, yumuşak içli dokusunu vermez. Bu yüzden kokoreççiler kuzu ile çalışır."
      },
      {
        tip: "baslik",
        metin: "Kokorecin içinde ne var?"
      },
      {
        tip: "liste",
        ogeler: [
          "Dış kat: temizlenmiş kuzu bağırsağı. Kokorece adını ve dokusunu veren kısım budur.",
          "İç kısım: genellikle kuzu iç organları; böbrek, yürek, akciğer gibi parçalar. Usta bunların etrafına bağırsağı sararak şişi kurar.",
          "Uykuluklu kokoreçte iç kısma bir de uykuluk (timus bezi) eklenir; tat daha zengin, doku daha yumuşak olur."
        ]
      },
      {
        tip: "paragraf",
        metin: "Bağırsağın temizliği kokorecin her şeyidir. Kokoreç hakkındaki ön yargıların neredeyse tamamı kötü temizlenmiş bağırsaktan gelir. İyi temizlenmiş kuzu bağırsağı ateşte koku yapmaz; ekmeğe kekik ve odun ateşinin kokusuyla girer."
      },
      {
        tip: "baslik",
        metin: "Kokoreçte protein var mı?"
      },
      {
        tip: "paragraf",
        metin: "Var. Kokoreç sakatattan yapıldığı için hem protein hem yağ açısından yoğun bir yiyecektir. Kesin değer; bağırsak ile iç organların oranına, şişin ne kadar yağ bıraktığına ve porsiyona göre değişir. Biz kendi ürünümüzün laboratuvar ölçümünü yaptırmadık; genel kalori ve besin değeri aralıklarını \"Kokoreç kaç kalori?\" yazımızda topladık."
      },
      {
        tip: "baslik",
        metin: "Kokorecin kısa tarihi"
      },
      {
        tip: "paragraf",
        metin: "Kokoreç Balkanlar ile Anadolu'nun ortak sofrasından gelir. Benzerleri Yunanistan'da kokoretsi, Arnavutluk ve Balkanlarda kukurec adıyla bilinir; kelimenin kökü de büyük olasılıkla bu Balkan adlarına dayanır. Hayvanın hiçbir parçasını israf etmeyen bir mutfağın ürünüdür: kesimden geriye kalan bağırsak ve iç organlar ustanın elinde şişe sarılıp ateşle yemeğe dönüşmüş."
      },
      {
        tip: "paragraf",
        metin: "2000'lerde Avrupa Birliği uyum süreci sırasında kokorecin yasaklanacağı uzun süre konuşuldu. Türkiye'de kokoreç yasaklanmadı; bugün sakatat, veteriner denetimli kesimhanelerden ve gıda mevzuatına uygun şekilde tedarik edilerek satılıyor. Tartışmanın kokorece kalan en iyi yanı, temizlik ve tedarik konusunda çıtayı yükseltmesi oldu."
      },
      {
        tip: "baslik",
        metin: "Bizde nasıl?"
      },
      {
        tip: "paragraf",
        metin: "Ocağımızda yalnızca kuzu kokoreç döner. Şiş odun ateşinde çevrilir, sipariş geldiğinde kesilip tezgâhta doğranır, kekik ve pul biber o an eklenir. Uykuluklu versiyonu isteyenler için menüde Special Atom ve Yarım Atom var."
      },
      {
        tip: "alinti",
        metin: "Kokoreci kokoreç yapan hayvan değil, temizlik ve ateştir; ama hayvan her zaman kuzudur."
      }
    ],
    ilgili: [
      {
        href: "/blog/kokorec-nedir-nasil-yapilir",
        label: "Kokoreç nasıl pişirilir?"
      },
      {
        href: "/blog/uykuluk-nedir-uykuluklu-kokorec",
        label: "Uykuluk nedir?"
      },
      {
        href: "/blog/kokorec-kac-kalori",
        label: "Kokoreç kaç kalori?"
      }
    ]
  },

  {
    slug: "bursada-ne-yenir-sokak-lezzetleri",
    title: "Bursa'da Ne Yenir? Bursa'nın Meşhur Yemekleri ve Sokak Lezzetleri | Kokology",
    description: "Bursa'da ne yenir? İskender, pideli köfte, İnegöl köfte, cantık, kestane şekeri ve gece sokak lezzetleri: Bursa'ya gelen birinin tatması gerekenler.",
    h1: "Bursa'da ne yenir?",
    ozet: "İskender'den kestane şekerine, cantıktan gece kokorecine: Bursa'ya yolu düşenin listesine yazması gereken lezzetler.",
    tarih: "2026-10-22",
    etiket: "Bursa rehberi",
    okumaDakika: 5,
    image: "/images/mekan/kokology-kokorec-bursa-nilufer-cadde-ataevler-dis-cephe.jpg",
    alt: "Kokology kokoreççi dış cephe, Cadde Ataevler — Nilüfer Bursa",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Bursa yemek konusunda iddialı bir şehir. Türkiye'nin dört bir yanına adını veren İskender buradan çıktı, köfte kültürü burada ayrı bir dal oldu, tatlıda da kestane şekeriyle tanınıyor. Şehre bir günlüğüne gelen biri için bile sofrada atlanmaması gerekenler var. Aşağıdaki liste bunları gündüzden geceye doğru sıralıyor."
      },
      {
        tip: "baslik",
        metin: "İskender kebap"
      },
      {
        tip: "paragraf",
        metin: "Bursa denince ilk akla gelen. İnce kesilmiş döner, tırnaklı pide küpleri, üstüne domates sosu ve sofrada dökülen kızgın tereyağı; yanında yoğurt. Bursa'da İskender bir öğle yemeğinden çok bir ritüeldir. Tarihi kebapçıların yanı sıra şehrin her semtinde iyi İskender bulmak mümkün."
      },
      {
        tip: "baslik",
        metin: "Pideli köfte ve İnegöl köfte"
      },
      {
        tip: "paragraf",
        metin: "Pideli köfte, İskender'in köfteli kardeşi gibidir: pide üzerinde ızgara köfte, domates sosu ve tereyağı. İnegöl köfte ise Bursa'nın ilçesi İnegöl'den adını alır; kıyma, soğan ve az baharatla yapılan, iri parçalı, sade bir köftedir. İkisi de şehirde çok sevilir ve ikisi de ateşin doğru kullanılmasına bağlıdır."
      },
      {
        tip: "baslik",
        metin: "Cantık ve pide"
      },
      {
        tip: "paragraf",
        metin: "Cantık, Bursa'ya Balkan göçüyle gelmiş, üzeri açık, kıymalı küçük bir pidedir; özellikle kahvaltıda ve öğleden önce yenir. Balkan mutfağının Bursa'daki izi cantıkla bitmez: börekler, pideler ve kokoreç de bu ortak sofradan gelir."
      },
      {
        tip: "baslik",
        metin: "Kestane şekeri ve Kemalpaşa tatlısı"
      },
      {
        tip: "paragraf",
        metin: "Bursa'dan eli boş dönülmez; en çok alınan hediye kestane şekeridir. Yerinde yenecek tatlı arıyorsanız peynirli hamurun şerbetle buluştuğu Kemalpaşa tatlısı da Bursa'nın kendi ilçesinden çıkmıştır. Yanına Bursa'nın meşhur Uludağ gazozu yakışır."
      },
      {
        tip: "baslik",
        metin: "Gece: Bursa'nın sokak lezzetleri"
      },
      {
        tip: "paragraf",
        metin: "Bursa'nın sofrası akşam yemeğiyle kapanmaz. Gece geç saatlerde aranan şeyler bellidir: kokoreç, köfte ekmek, sucuk ekmek, midye dolma. Ayaküstü ya da oturarak, yanında ayran veya şalgamla yenen bu lezzetler özellikle Nilüfer gibi gençlerin ve ailelerin yoğun olduğu semtlerde gecenin son durağıdır."
      },
      {
        tip: "liste",
        ogeler: [
          "Kokoreç — odun ateşinde dönen kuzu kokoreç, kekik ve pul biberle sıcak ekmek arası.",
          "Köfte ekmek — mangalda pişen köfte, közlenmiş biberle.",
          "Sucuk ekmek — kalın kesim sucuk, kızarmış ekmek.",
          "Midye dolma — baharatlı iç pilav, bol limon."
        ]
      },
      {
        tip: "baslik",
        metin: "Kokology: Nilüfer'de gece durağı"
      },
      {
        tip: "paragraf",
        metin: "Kokology, Nilüfer'de Ataevler'de, Cadde Ataevler'deki kokoreççimiz. Listenin son başlığındaki sokak lezzetlerinin hepsi menümüzde var: odun ateşinde dönen kuzu kokoreç, köfte, sucuk ekmek, midye dolma ve pilavlar. Her gün gece 03.00'e kadar açığız; Bursa'da gezip günü bir kokoreçle kapatmak isteyenler için adres burası."
      },
      {
        tip: "alinti",
        metin: "Bursa'da gündüz İskender yenir; gece ise kokoreç."
      }
    ],
    ilgili: [
      {
        href: "/blog/nilufer-ataevlerde-ne-yenir",
        label: "Nilüfer ve Ataevler'de ne yenir?"
      },
      {
        href: "/blog/bursada-kokorec-nerede-yenir",
        label: "Bursa'da kokoreç nerede yenir?"
      },
      {
        href: "/menu",
        label: "Tüm menü ve fiyatlar"
      }
    ]
  },

  {
    slug: "kokorec-baharati-ve-ekmegi",
    title: "Kokoreç Baharatı Nedir? Kokoreç Ekmeği Nasıl Olmalı? | Kokology Bursa",
    description: "Kokoreç baharatında neler var, ne zaman eklenir? Kokoreç ekmeği nasıl olmalı? Kekik, pul biber ve sıcak ekmeğin kokorecin tadındaki payı.",
    h1: "Kokoreç baharatı ve kokoreç ekmeği",
    ozet: "Kokoreç baharatında ne var, neden servis anında eklenir, ekmek neden sıcak olmalı? Kokorecin tadının yarısını yapan iki ayrıntı.",
    tarih: "2026-10-22",
    etiket: "Merak edilenler",
    okumaDakika: 4,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-06.jpg",
    alt: "Kokology kokoreç ekmek arası, kekik ve pul biberle baharatlanmış — Bursa Nilüfer Ataevler",
    bloklar: [
      {
        tip: "paragraf",
        metin: "Kokorecin tadı yalnızca şişte, ateşin başında oluşmaz. Son birkaç saniyede tezgâhta olan iki şey, baharat ve ekmek, tadın neredeyse yarısını belirler. İyi pişmiş bir kokoreç yanlış baharat ya da soğuk ekmekle sıradanlaşır; ortalama bir kokoreç bile doğru baharat ve sıcak ekmekle toparlanır."
      },
      {
        tip: "baslik",
        metin: "Kokoreç baharatında ne var?"
      },
      {
        tip: "paragraf",
        metin: "Kokoreç baharatının iki temel taşı kekik ve pul biberdir. Kokorecin kendine ait güçlü tadını bastırmadan tamamlayan ikili budur. Üzerine tuz ve karabiber eklenir; bazı ustalar çok az kimyon da kullanır. Hazır \"kokoreç baharatı\" adıyla satılan karışımlar da büyük ölçüde bu baharatlardan oluşur."
      },
      {
        tip: "liste",
        ogeler: [
          "Kekik — kokorecin kokusunu veren baharat. Kurutulmuş kekik kullanılır.",
          "Pul biber — renk ve hafif acı verir. Acılı isteyen daha fazlasını ister.",
          "Tuz ve karabiber — temel tat.",
          "Kimyon — isteğe bağlı ve çok az; fazlası kokorecin tadını örter."
        ]
      },
      {
        tip: "baslik",
        metin: "Baharat ne zaman eklenir?"
      },
      {
        tip: "paragraf",
        metin: "Püf noktası zamanlamadır. Kekik ve pul biber uzun süre ateş gördüğünde kokusunu kaybeder, hatta acılaşır. Bu yüzden baharat şişe sürülmez; kokoreç siparişte şişten kesilip tezgâhta doğranırken eklenir. Önceden karıştırılıp bekletilen baharatın da kokusu uçar. Kokoreç ekmeğe girerken taze kekik kokmalıdır."
      },
      {
        tip: "baslik",
        metin: "Domates ve biber"
      },
      {
        tip: "paragraf",
        metin: "Bazı kokoreççiler doğrama sırasında domates ve sivri biber de ekler. Sebze taze bir tat katar ama suyu kokorecin çıtır kenarlarını yumuşatır. Sebzeli ya da sade istemek tamamen damak meselesidir; doğru ya da yanlışı yoktur."
      },
      {
        tip: "baslik",
        metin: "Kokoreç ekmeği nasıl olmalı?"
      },
      {
        tip: "paragraf",
        metin: "Kokoreç ekmeği iki şey ister: sıcak olacak ve kokorecin yağını emecek. Soğuk ekmek yağı tutmaz, lokma dağılır ve kokoreç ekmekten ayrı bir şey gibi kalır. Ekmeğin içi ateşte ya da kokorecin pişirildiği sacda kısa süre ısıtıldığında hem ılır hem yağı alır; kokoreç ile ekmek tek bir lokmaya dönüşür."
      },
      {
        tip: "liste",
        ogeler: [
          "Sıcak olsun — ılık değil, sıcak.",
          "İçi yumuşak, dışı hafif kıtır olsun; kokorecin yağını emebilsin.",
          "Fazla kalın olmasın; kokoreci bastırmasın, taşısın.",
          "Çeyrek, yarım, tam: ekmeğin boyu porsiyonun boyunu belirler."
        ]
      },
      {
        tip: "baslik",
        metin: "Evde kokoreç yapanlar için"
      },
      {
        tip: "paragraf",
        metin: "Evde hazır kokoreç pişiriyorsanız aynı kural geçerli: baharatı tavadan alırken ekleyin, ekmeğin iç yüzünü kokorecin kaldığı tavaya birkaç saniye bastırın. Adım adım tarif için \"Evde kokoreç nasıl pişirilir?\" yazımıza bakabilirsiniz."
      },
      {
        tip: "baslik",
        metin: "Bizde nasıl?"
      },
      {
        tip: "paragraf",
        metin: "Kokology'de kokoreç odun ateşinde döner, sipariş verildiğinde şişten kesilip tezgâhta doğranır. Kekik ve pul biber o an eklenir; önceden karıştırılmış baharat kullanmayız. Ekmek de sıcak gider."
      },
      {
        tip: "alinti",
        metin: "Kokorecin yarısı ateşte, yarısı tezgâhta pişer."
      }
    ],
    ilgili: [
      {
        href: "/menu/kokorec",
        label: "Güncel kokoreç fiyatları"
      },
      {
        href: "/blog/evde-kokorec-nasil-pisirilir",
        label: "Evde kokoreç nasıl pişirilir?"
      },
      {
        href: "/blog/ceyrek-yarim-tam-kokorec-ne-demek",
        label: "Çeyrek, yarım, tam kokoreç ne demek?"
      }
    ]
  },
  {
    slug: "bursa-kokorec-siparis-paket-kokorec",
    title: "Bursa'da Kokoreç Siparişi: Paket Kokoreç, Trendyol ve Yemeksepeti | Kokology Bursa",
    description: "Bursa'da gece kokoreç siparişi nasıl verilir? Trendyol Yemek ve Yemeksepeti'nden paket kokoreç, telefonla gel-al sipariş ve pakette sıcak kalması için ipuçları.",
    h1: "Bursa'da kokoreç siparişi: paket kokoreç nasıl verilir?",
    ozet: "Trendyol Yemek ve Yemeksepeti'nden sipariş, telefonla gel-al, hangi porsiyon pakette iyi gider ve kokoreç eve gelince ne yapılır.",
    tarih: "2026-11-07",
    etiket: "Sipariş rehberi",
    okumaDakika: 4,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-10.jpg",
    alt: "Kokology paket kokoreç, sıcak ekmek arası — Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Kokoreç çoğu zaman gece canı çekilen bir şey. Dışarı çıkmak istemediğiniz akşamlarda, maç izlerken ya da geç saatte işten dönerken kapıya gelmesi en pratik yol. Kokology'den kokoreç almanın üç yolu var: yemek uygulamaları, telefonla gel-al ve doğrudan dükkân."},
      {tip: "baslik", metin: "Trendyol Yemek ve Yemeksepeti'nden sipariş"},
      {tip: "paragraf", metin: "Kokology, Trendyol Yemek ve Yemeksepeti'nde yer alıyor. Uygulamayı açıp \"Kokology\" diye aratmanız yeterli. Teslimat yapılan bölge ve o anki teslimat süresi adresinize göre uygulamada görünür; adresiniz kapsama alanındaysa menünün tamamı karşınıza çıkar."},
      {tip: "liste", ogeler: ["Uygulamada \"Kokology\" diye aratın.", "Adresinizi girin; teslimat bölgesi ve tahmini süre görünür.", "Kokoreci çeyrek, yarım, tam ya da porsiyon olarak seçin.", "Acılı ya da az baharatlı gibi isteklerinizi notlar kısmına yazabilirsiniz."]},
      {tip: "baslik", metin: "Telefonla gel-al sipariş"},
      {tip: "paragraf", metin: "Yolunuz Ataevler'den geçiyorsa en hızlısı telefonla önceden sipariş verip gelip almak. 0531 715 11 95'i arayın, siparişinizi söyleyin; geldiğinizde paketiniz hazır olsun. Otopark ücretsiz, bekleme yok."},
      {tip: "baslik", metin: "Pakette hangi porsiyon iyi gider?"},
      {tip: "paragraf", metin: "Kokoreç sipariş anında şişten kesilip doğrandığı için pakette de taze çıkar. Porsiyon seçerken kaç kişi yiyeceğinizi düşünün:"},
      {tip: "liste", ogeler: ["Tek kişi, hafif bir şey: çeyrek kokoreç (230 ₺)", "Tek kişi, doyurucu: yarım kokoreç (380 ₺) ya da uykuluklu Yarım Atom (650 ₺)", "İki kişi paylaşacaksa: tam kokoreç (740 ₺)", "Ekmeksiz, tabakta isteyenler: porsiyon kokoreç (800 ₺)", "Yanına: 10'lu midye dolma (250 ₺) ve ayran"]},
      {tip: "paragraf", metin: "Fiyatlar dükkân menüsüne göredir; uygulamalardaki fiyatlar platform koşullarına göre farklı olabilir. Güncel dükkân fiyatları her zaman menü sayfamızda."},
      {tip: "baslik", metin: "Paket kokoreç eve gelince"},
      {tip: "paragraf", metin: "Kokoreç en iyi sıcakken yenir. Paketi gelir gelmez açın; kapalı kalırsa buhar ekmeği yumuşatır. Biraz soğuduysa ekmeği açıp kokoreci tavada bir iki dakika çevirmek ve ekmeğin iç yüzünü aynı tavaya kısa süre bastırmak tadını büyük ölçüde geri getirir. Mikrodalga ekmeği lastikleştirir, önermiyoruz."},
      {tip: "baslik", metin: "Kaça kadar sipariş verilir?"},
      {tip: "paragraf", metin: "Dükkân her gün 11.00 ile 03.00 arasında açık. Uygulamalarda sipariş alabildiğimiz saatler o günkü yoğunluğa göre değişebilir; uygulamada Kokology \"açık\" görünüyorsa siparişiniz alınıyor demektir."},
      {tip: "alinti", metin: "Kokoreç beklemeyi sevmez; paketi kapıda açın."}
    ],
    ilgili: [
      { href: "/menu/kokorec", label: "Güncel kokoreç fiyatları" },
      { href: "/blog/ceyrek-yarim-tam-kokorec-ne-demek", label: "Çeyrek, yarım, tam kokoreç ne demek?" },
      { href: "/blog/nilufer-ataevler-gece-acik-kokorec", label: "Nilüfer ve Ataevler'de gece açık kokoreç" }
    ]
  },
  {
    slug: "midye-zehirlenmesi-belirtileri-ne-yapmali",
    title: "Midye Zehirlenmesi Belirtileri Nelerdir, Ne Yapmalı? | Kokology Bursa",
    description: "Midye zehirlenmesi neden olur, belirtileri nelerdir, kaç saatte başlar ve ne zaman doktora gidilir? Midye dolmayı güvenle yemek için bilmeniz gerekenler.",
    h1: "Midye zehirlenmesi: belirtileri nelerdir, ne yapmalı?",
    ozet: "Midye zehirlenmesinin nedenleri, belirtileri, ne zaman acile gidilmesi gerektiği ve midye dolmayı güvenle yemenin yolları.",
    tarih: "2026-11-07",
    etiket: "Merak edilenler",
    okumaDakika: 4,
    image: "/images/urun/kokology-midye-dolma-bursa-nilufer-04.jpg",
    alt: "Kokology midye dolma tabağı, limon dilimleriyle — Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Midye dolma sevilen bir sokak lezzeti ama \"ya dokunursa\" sorusu hep akıldadır. Bu yazıda midye zehirlenmesinin neden olduğunu, belirtilerini ve ne zaman doktora gidilmesi gerektiğini genel hatlarıyla anlatıyoruz. Kısa cevap: risk midyenin kendisinden çok, nereden geldiğinden ve nasıl saklandığından doğar."},
      {tip: "not", metin: "Bu yazı genel bilgi içindir, tıbbi tavsiye değildir. Belirtileriniz varsa bir sağlık kuruluşuna başvurun. Acil durumlarda 112'yi arayın."},
      {tip: "baslik", metin: "Midye zehirlenmesi neden olur?"},
      {tip: "liste", ogeler: ["Kirli sudan toplanan midye: Midye suyu süzerek beslenir; kirli sulardaki bakteri ve virüsler midyede birikebilir.", "Uzun süre bekletme: Pişmiş midye dolma sıcakta uzun süre açıkta kalırsa bakteri hızla çoğalır.", "Deniz kaynaklı toksinler: Bazı dönemlerde denizdeki alg patlamaları midyede toksin birikmesine yol açabilir; bu toksinler pişirmeyle yok olmaz.", "Alerji: Kabuklu deniz ürünü alerjisi zehirlenme değildir ama midye sonrası en ciddi tepkilerden birini verebilir."]},
      {tip: "baslik", metin: "Belirtileri nelerdir?"},
      {tip: "paragraf", metin: "Mide-bağırsak kaynaklı zehirlenmelerde belirtiler genellikle yedikten birkaç saat ile bir iki gün sonra başlar:"},
      {tip: "liste", ogeler: ["Bulantı ve kusma", "İshal", "Karın ağrısı ve kramp", "Halsizlik, bazen ateş"]},
      {tip: "paragraf", metin: "Alerjik tepki ise genellikle çok daha hızlı, dakikalar içinde ortaya çıkar: kaşıntı, ciltte kızarıklık, dudak ya da dilde şişlik, nefes darlığı."},
      {tip: "baslik", metin: "Ne zaman acile gidilmeli?"},
      {tip: "liste", ogeler: ["Nefes darlığı, yüzde, dudakta ya da dilde şişlik varsa (alerji olabilir, beklemeden 112)", "Ağızda, yüzde ya da ellerde uyuşma, karıncalanma, görme bozukluğu varsa", "Kusma nedeniyle sıvı tutulamıyorsa ya da susuzluk belirtileri varsa", "Yüksek ateş veya kanlı ishal varsa", "Hamile, yaşlı, küçük çocuk ya da bağışıklığı zayıf biriyse"]},
      {tip: "paragraf", metin: "Hafif belirtilerde en önemli şey bol sıvı almak ve dinlenmektir. Belirtiler geçmiyor ya da ağırlaşıyorsa doktora başvurun; ilaç kullanımına kendi başınıza karar vermeyin."},
      {tip: "baslik", metin: "Midye dolmayı güvenle yemek için"},
      {tip: "liste", ogeler: ["Kalabalık, sürümü yüksek, midyenin bekletilmeden satıldığı yerleri seçin.", "Güneş altında ya da açıkta saatlerce duran midyeden uzak durun.", "Kokusu deniz kokmalı; ekşi ya da keskin bir koku varsa yemeyin.", "İlk lokmada en ufak bir ekşilik hissederseniz devam etmeyin.", "Kabuklu deniz ürünü alerjiniz varsa az miktarı bile denemeyin."]},
      {tip: "paragraf", metin: "Taze midye dolmanın görünüşü, kokusu ve pirinci nasıl olur, ayrıntılarıyla \"Midye dolma neyden yapılır, zararlı mı?\" yazımızda anlattık."},
      {tip: "baslik", metin: "Bizde midye dolma"},
      {tip: "paragraf", metin: "Kokology'de midye dolma kapalı mekânda, limonla servis edilir: tanesi 25 ₺, 10'lu tabak 250 ₺, 50'lik kova 1150 ₺. Midyeyle ilgili bir sorunuz olursa tezgâhtaki ekibe sormaktan çekinmeyin."},
      {tip: "alinti", metin: "İyi midyeyi limon güzelleştirir; kötü midyeyi limon kurtarmaz."}
    ],
    ilgili: [
      { href: "/blog/midye-dolma-neyden-yapilir-zararli-mi", label: "Midye dolma neyden yapılır, zararlı mı?" },
      { href: "/menu/midye", label: "Midye dolma fiyatları" },
      { href: "/blog/midye-dolma-kac-kalori-kac-tane-yenir-fiyatlari", label: "Midye dolma kaç kalori, kaç tane yenir?" }
    ]
  },
  {
    slug: "midye-dolma-kac-kalori-kac-tane-yenir-fiyatlari",
    title: "Midye Dolma Kaç Kalori, Kaç Tane Yenir? Bursa Midye Dolma Fiyatları | Kokology Bursa",
    description: "Midye dolma kaç kalori, bir öğünde kaç tane yenir, nasıl yenir? Bursa Nilüfer'de midye dolma fiyatları: adet, 10'lu tabak ve 50'lik kova.",
    h1: "Midye dolma kaç kalori, kaç tane yenir?",
    ozet: "Bir tane midye dolmanın yaklaşık kalorisi, bir öğünde kaç tane yenir, doğru yeme şekli ve Bursa'da midye dolma fiyatları.",
    tarih: "2026-11-07",
    etiket: "Merak edilenler",
    okumaDakika: 4,
    image: "/images/urun/kokology-midye-dolma-bursa-nilufer-04.jpg",
    alt: "Limonlu midye dolma tabağı — Kokology Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Midye dolma \"bir tane daha\" diye diye yenen bir şey; sayı kaçınca kalori de merak edilir. Aşağıdaki değerler yaygın olarak kabul gören genel aralıklardır, Kokology'nin laboratuvar ölçümü değildir. Midyenin büyüklüğü ve içindeki pilavın miktarı sonucu değiştirir."},
      {tip: "baslik", metin: "Bir midye dolma kaç kalori?"},
      {tip: "paragraf", metin: "Orta boy bir midye dolma genel olarak yaklaşık 35 ile 50 kalori arasında hesaplanır. Kalorinin büyük kısmı midyeden değil, içindeki pirinçten ve yağdan gelir; midyenin kendisi düşük kalorili, proteinli bir deniz ürünüdür."},
      {tip: "liste", ogeler: ["1 adet: yaklaşık 35–50 kcal", "10 adet: yaklaşık 350–500 kcal", "20 adet: yaklaşık 700–1000 kcal"]},
      {tip: "paragraf", metin: "Kıyas için: 10'lu bir tabak midye dolma, kabaca yarım ekmek arası bir sokak lezzetiyle aynı kalori aralığına düşer."},
      {tip: "baslik", metin: "Bir öğünde kaç tane yenir?"},
      {tip: "paragraf", metin: "Bunun kuralı yok ama alışkanlıklar belli:"},
      {tip: "liste", ogeler: ["Atıştırmalık olarak: 5–10 tane", "Kokoreç ya da köftenin yanında: 10'lu bir tabak iki kişiye yeter", "Tek başına öğün olarak: 15–20 tane"]},
      {tip: "paragraf", metin: "Midye ilk kez yiyenler ya da uzun süredir yemeyenler için az başlamak en doğrusu; mideye ağır gelip gelmediğini görürsünüz."},
      {tip: "baslik", metin: "Midye dolma nasıl yenir?"},
      {tip: "liste", ogeler: ["Kabuğun üst yarısını ayırın.", "Limonu her tanede ayrı sıkın; önceden sıkılırsa pilav sulanır.", "Ayırdığınız kabuğu kaşık gibi kullanıp midyeyi pilavıyla birlikte tek seferde alın."]},
      {tip: "baslik", metin: "Bursa'da midye dolma fiyatları"},
      {tip: "paragraf", metin: "Midye dolma fiyatı büyüklüğe, satış yerine ve servis şekline göre değişir; seyyar tezgâhla oturmalı bir mekân aynı fiyatı vermez. Kokology'de güncel fiyatlar şöyle:"},
      {tip: "liste", ogeler: ["1 adet: 25 ₺", "10 adet: 250 ₺", "50 adetlik kova: 1150 ₺"]},
      {tip: "paragraf", metin: "Kalabalık gelenler için kova daha avantajlı. Fiyatlar değişirse ilk menü sayfamızda güncellenir."},
      {tip: "baslik", metin: "Kokoreçle birlikte"},
      {tip: "paragraf", metin: "Gece sofrasının klasik ikilisi: kokoreç yağlı ve baharatlı, midye dolma limonla ferah. Bir tam kokoreç ve 10'lu midye iki üç kişilik bir masayı rahat doyurur."},
      {tip: "alinti", metin: "Midye saymakla bitmez; limonu sıkmayı unutmayın."}
    ],
    ilgili: [
      { href: "/menu/midye", label: "Midye dolma: adet, 10'lu, kova" },
      { href: "/blog/midye-dolma-neyden-yapilir-zararli-mi", label: "Midye dolma neyden yapılır, zararlı mı?" },
      { href: "/blog/kokorec-kac-kalori", label: "Kokoreç kaç kalori?" }
    ]
  },
  {
    slug: "kokorec-cesitleri-izmir-istanbul-kokoreci-farki",
    title: "Kokoreç Çeşitleri: İzmir Kokoreci ile İstanbul Kokoreci Farkı | Kokology Bursa",
    description: "Kokoreç çeşitleri nelerdir? İzmir kokoreci ile İstanbul kokoreci arasındaki farklar, uykuluklu, porsiyon ve pilav üstü kokoreç. Bursa'da kokoreç nasıl yenir?",
    h1: "Kokoreç çeşitleri: İzmir, İstanbul ve Bursa kokoreci",
    ozet: "İzmir ile İstanbul kokoreci neden farklı anlatılır, uykuluklu, porsiyon ve pilav üstü kokoreç nedir, Bursa'da nasıl yenir?",
    tarih: "2026-11-07",
    etiket: "Temel bilgi",
    okumaDakika: 5,
    image: "/images/urun/kokology-kokorec-porsiyon-bursa-nilufer-06.jpg",
    alt: "Tabakta porsiyon kokoreç — Kokology Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Kokorecin hammaddesi her yerde aynı: kuzu bağırsağı, şişe sarılıp ateşte pişirilir. Ama \"İzmir kokoreci başka\" diyen de çok, \"asıl kokoreç İstanbul'da\" diyen de. Farkı yaratan şehirden çok alışkanlıklar: nasıl doğrandığı, içine ne katıldığı, hangi ekmekle ve ne kadar verildiği."},
      {tip: "baslik", metin: "İzmir kokoreci nasıl anlatılır?"},
      {tip: "paragraf", metin: "Ege'de kokoreç güçlü bir gece kültürü. İzmir kokoreci denince genellikle ince doğranmış, bol kekik ve pul biberle baharatlanmış, sıcak ekmeğe basılan bir kokoreç anlatılır. Pek çok yerde kokoreç sade verilir, domates ve biber eklenmez. Ekmek ölçüsü ve porsiyon da yerden yere değişir; İzmir'e alışkın biri başka şehirde ekmek boyunu farklı bulabilir."},
      {tip: "baslik", metin: "İstanbul kokoreci nasıl anlatılır?"},
      {tip: "paragraf", metin: "İstanbul'da kokoreççi sayısı çok olduğu için tek bir tarzdan söz etmek zor. Yaygın anlatıma göre burada doğrama sırasında domates ve sivri biber eklemek daha sık görülür; kokoreç biraz daha iri doğranabilir. Yarım ekmek ve çeyrek ekmek en bilinen ölçülerdir."},
      {tip: "paragraf", metin: "Bu farklar kesin kurallar değil; aynı şehirde iki kokoreççi birbirinden çok farklı kokoreç yapabilir. En doğru ölçü, kokorecin ateşte iyi pişmiş, sipariş anında doğranmış ve sıcak ekmekle gelmiş olması."},
      {tip: "baslik", metin: "Diğer kokoreç çeşitleri"},
      {tip: "liste", ogeler: ["Uykuluklu kokoreç: İçine uykuluk (timüs bezi) eklenen, daha zengin tatlı kokoreç.", "Porsiyon kokoreç: Ekmeksiz, tabakta servis edilen kokoreç.", "Pilav üstü kokoreç: Tereyağlı pilavın üstüne doğranmış kokoreç.", "Tavuk ve mantar kokoreç: Kuzu bağırsağı yerine tavuk ya da mantarla yapılan, kokoreç tadını taklit eden yemekler.", "Kokoretsi: Yunanistan ve Balkanlar'da, özellikle Paskalya'da yapılan, iç organların bağırsakla sarıldığı akraba bir yemek."]},
      {tip: "baslik", metin: "Bursa'da kokoreç"},
      {tip: "paragraf", metin: "Bursa'nın kendine ait bir kokoreç tarzı yok; şehirde hem Ege hem İstanbul alışkanlıkları bir arada. Kokology'de kokoreç odun ateşinde döner, sipariş geldiğinde şişten kesilip tezgâhta doğranır, kekik ve pul biber o an eklenir; yanına közlenmiş domates ve biber gider."},
      {tip: "liste", ogeler: ["Çeyrek kokoreç: 230 ₺", "Yarım kokoreç: 380 ₺", "Üç çeyrek: 580 ₺ · Tam: 740 ₺", "Porsiyon kokoreç: 800 ₺", "Yarım Atom (uykuluklu): 650 ₺ · Special Atom: 1200 ₺", "Kokoreçli pilav: 470 ₺"]},
      {tip: "paragraf", metin: "Ekmek ölçüsü şehirden şehre değiştiği için porsiyonlarımızı ve fiyatlarımızı menüde açıkça yazıyoruz; ne alacağınızı bilerek sipariş verin."},
      {tip: "alinti", metin: "Kokorecin memleketi yok; iyi pişeni kazanır."}
    ],
    ilgili: [
      { href: "/blog/uykuluk-nedir-uykuluklu-kokorec", label: "Uykuluk nedir, uykuluklu kokoreç nasıl olur?" },
      { href: "/blog/tavuk-kokorec-mantar-kokorec-nedir", label: "Tavuk kokoreç ve mantar kokoreç nedir?" },
      { href: "/menu/kokorec", label: "Güncel kokoreç fiyatları" }
    ]
  },
  {
    slug: "bursa-gece-acik-yemek-yerleri",
    title: "Bursa'da Gece Açık Yemek Yerleri: Gece 03.00'e Kadar Ne Yenir? | Kokology Bursa",
    description: "Bursa'da gece açık yemek yerleri arıyorsanız: gece geç saatte ne yenir, açık yer seçerken nelere bakılır, Nilüfer Ataevler'de 03.00'e kadar açık kokoreç.",
    h1: "Bursa'da gece açık yemek yerleri: gece ne yenir?",
    ozet: "Bursa'da gece geç saatte acıkınca ne yenir, açık bir yer seçerken nelere bakmalı ve Nilüfer'de 03.00'e kadar açık seçenek.",
    tarih: "2026-11-07",
    etiket: "Bursa rehberi",
    okumaDakika: 4,
    image: "/images/mekan/kokology-kokorec-bursa-nilufer-cadde-ataevler-dis-cephe.jpg",
    alt: "Kokology dış cephe, Ataevler cadde — Bursa Nilüfer gece açık kokoreç",
    bloklar: [
      {tip: "paragraf", metin: "Gece yarısından sonra acıkmak Bursa'da da sık yaşanan bir durum: maç çıkışı, gece vardiyası, uzun bir yolculuk ya da sadece geç saatte canın bir şey çekmesi. Şehrin büyük kısmı erken kapansa da gece açık kalan yerler var. Bu rehber, gece ne yenir ve açık bir yer seçerken nelere bakılır sorularına cevap veriyor."},
      {tip: "baslik", metin: "Bursa'da gece ne yenir?"},
      {tip: "paragraf", metin: "Gece geç saatte açık kalan yerler genellikle hızlı hazırlanan, sıcak ve doyurucu yemekler sunar:"},
      {tip: "liste", ogeler: ["Kokoreç: Gece yemeğinin klasiği; sipariş anında doğranır, sıcak ekmekle gelir.", "Çorba ve işkembe: Özellikle kış gecelerinde ve sabaha karşı tercih edilir.", "Köfte, sucuk ve dürüm gibi ekmek arası seçenekler", "Midye dolma: Kokorecin yanında hafif bir eşlikçi."]},
      {tip: "baslik", metin: "Gece açık yer seçerken nelere bakmalı?"},
      {tip: "liste", ogeler: ["Gerçekten açık mı? Google'daki çalışma saatlerine bakın; şüpheniz varsa gitmeden arayın.", "Mutfak açık mı? Bazı yerler açık görünür ama mutfak erken kapanır.", "Otopark: Gece cadde kenarında yer bulmak zor olabilir.", "Oturacak yer: Ayaküstü mü, oturmalı mı?", "Paket seçeneği: Eve götürmek ya da uygulamadan sipariş vermek mümkün mü?"]},
      {tip: "baslik", metin: "Nilüfer ve Ataevler'de gece"},
      {tip: "paragraf", metin: "Kokology her gün 11.00'den 03.00'e kadar açık; hafta sonu da aynı saatlerde. Kokoreç gece de odun ateşinde döner, sipariş geldiğinde şişten kesilir. Menüde kokorecin yanında köfte, sucuk ekmek, midye dolma ve pilav da var; sofrada kokoreç yemeyen biri olsa da sorun çıkmaz."},
      {tip: "liste", ogeler: ["Adres: Ataevler, Yılmaz Akkılıç Cd. No:18/A, Nilüfer / Bursa", "Otopark ücretsiz", "İç mekân ve açık hava bölümü", "Telefonla gel-al sipariş: 0531 715 11 95", "Trendyol Yemek ve Yemeksepeti'nde \"Kokology\""]},
      {tip: "baslik", metin: "Gece kokoreç için kısa öneri"},
      {tip: "paragraf", metin: "Gece geç saatte ağır gelmesin istiyorsanız çeyrek ya da yarım kokoreç yeterli; yanına ayran ya da şalgam iyi gider. Kalabalıksanız tam kokoreci ortaya alıp yanına 10'lu midye eklemek en pratik çözüm."},
      {tip: "alinti", metin: "Şehir uyusa da ocak 03.00'e kadar yanıyor."}
    ],
    ilgili: [
      { href: "/blog/nilufer-ataevler-gece-acik-kokorec", label: "Nilüfer ve Ataevler'de gece açık kokoreç" },
      { href: "/blog/bursa-kokorec-siparis-paket-kokorec", label: "Bursa'da kokoreç siparişi" },
      { href: "/blog/bursada-ne-yenir-sokak-lezzetleri", label: "Bursa'da ne yenir? Sokak lezzetleri" }
    ]
  },
  {
    slug: "midye-ne-zaman-yenir-hangi-aylarda-yenir",
    title: "Midye Ne Zaman Yenir? Hangi Aylarda Yenir? | Kokology Bursa",
    description: "Midye hangi aylarda yenir, kışın daha mı iyi, yazın yenir mi? \"R'li aylar\" kuralının mantığı ve midye dolmayı her mevsim güvenle yemek için bakılacaklar.",
    h1: "Midye ne zaman yenir? Hangi aylarda yenir?",
    ozet: "\"R'li aylar\" kuralı nereden geliyor, kışın midye neden daha rahat yenir ve mevsim ne olursa olsun midye dolmada nelere bakılmalı.",
    tarih: "2026-12-02",
    etiket: "Merak edilenler",
    okumaDakika: 4,
    image: "/images/urun/kokology-midye-dolma-bursa-nilufer-04.jpg",
    alt: "Limonlu midye dolma tabağı, kış akşamı — Kokology Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Hava soğuyunca midye tezgâhlarının önü de kalabalıklaşır. Bu kalabalığın bir nedeni de eski bir inanış: midyenin asıl mevsimi kıştır. Kısa cevap şu: soğuk aylar midye dolma için en rahat dönemdir, ama yılın her ayında belirleyici olan takvimden çok midyenin nereden geldiği ve nasıl saklandığıdır."},
      {tip: "baslik", metin: "Midye hangi aylarda yenir?"},
      {tip: "paragraf", metin: "Halk arasında bilinen kural, adında \"r\" harfi geçen aylarda midye yenir, geçmeyen aylarda yenmez. Kural aslında Avrupa dillerindeki ay adlarından gelir: İngilizce ya da Fransızcada eylülden nisana kadar her ayın adında \"r\" vardır. Türkçe ay adlarında harf tutmaz ama anlamı aynıdır: mayıs, haziran, temmuz ve ağustos \"yenmez\" aylar sayılır, midye mevsimi eylülde açılır, nisanda kapanır."},
      {tip: "liste", ogeler: ["Eylül – Kasım: Hava serinler, midye mevsimi açılır.", "Aralık – Şubat: Midye dolma için en rahat dönem. Soğuk havada pişmiş midye tezgâhta daha yavaş bozulur.", "Mart – Nisan: Mevsim sürer; havalar ısındıkça saklamaya daha çok dikkat edilmeli.", "Mayıs – Ağustos: Kuralın \"yenmez\" dediği aylar. Bugün yasak değil, dikkat dönemi olarak görmek daha doğru."]},
      {tip: "baslik", metin: "Kışın midye neden daha rahat yenir?"},
      {tip: "liste", ogeler: ["Hava soğuktur: Midye dolma pişirildikten sonra oda sıcaklığında bekler. Sıcak havada bakteri çok daha hızlı çoğalır; kışın bu risk belirgin şekilde azalır.", "Deniz suyu soğuktur: Midyede toksin birikmesine yol açabilen alg patlamaları genellikle ılık sularda görülür.", "Tezgâh hızlı döner: Soğuk gecelerde midyeye ilgi artar, kalabalık tezgâhta midye uzun süre beklemez."]},
      {tip: "baslik", metin: "Yazın midye yenmez mi?"},
      {tip: "paragraf", metin: "Yenir. Kuralın ortaya çıktığı dönemde soğuk zincir yoktu; sıcak ayda toplanan, saatlerce taşınan midye gerçekten riskliydi. Bugün denetimli üretim, kayıtlı tedarik ve soğuk muhafaza sayesinde yazın da güvenle midye yenebiliyor. Yalnız yaz aylarında seçici olmak gerekir: güneş altında, açıkta saatlerce duran midyeden uzak durun."},
      {tip: "baslik", metin: "Mevsim ne olursa olsun bakılacak üç şey"},
      {tip: "liste", ogeler: ["Koku: Midye dolma deniz kokar. Ekşi ya da keskin bir koku varsa yemeyin.", "Görünüş: Midye dolgun ve parlak, pirinç tane tane olmalı. Büzüşmüş, kurumuş ya da sulanmış midye taze değildir.", "Bekleme: Midyenin nerede ve ne kadar beklediğine bakın. Kapalı, serin ve sürümü yüksek tezgâh her zaman daha güvenlidir."]},
      {tip: "paragraf", metin: "Taze midyeyi nasıl anlayacağınızı \"Midye dolma neyden yapılır, zararlı mı?\" yazımızda daha ayrıntılı anlattık. Midye sonrası rahatsızlık hissedenler için belirtiler ve yapılması gerekenler de \"Midye zehirlenmesi\" yazımızda."},
      {tip: "not", metin: "Bu yazı genel bilgi içindir, tıbbi tavsiye değildir. Kabuklu deniz ürünü alerjiniz varsa mevsim fark etmeksizin midye yemeyin."},
      {tip: "baslik", metin: "Kış gecesinin ikilisi: kokoreç ve midye"},
      {tip: "paragraf", metin: "Kokoreç yağlı ve baharatlı, midye dolma ise limonla hafif ve ferah. Soğuk bir akşam ikisi birlikte iyi gider. Kokology'de midye dolma limonla servis edilir: tanesi 25 ₺, 10'lu tabak 250 ₺, kalabalık sofralar için 50'lik kova 1150 ₺. Her gün 11.00 ile 03.00 arası açığız."},
      {tip: "alinti", metin: "Takvim yol gösterir; son sözü midyenin kokusu söyler."}
    ],
    ilgili: [
      { href: "/blog/midye-dolma-neyden-yapilir-zararli-mi", label: "Midye dolma neyden yapılır, zararlı mı?" },
      { href: "/blog/midye-zehirlenmesi-belirtileri-ne-yapmali", label: "Midye zehirlenmesi belirtileri" },
      { href: "/menu/midye", label: "Midye dolma fiyatları" }
    ]
  },
  {
    slug: "kokorec-yanina-ne-gider",
    title: "Kokoreç Yanına Ne Gider? Közleme, Turşu, Midye | Kokology Bursa",
    description: "Kokoreç yanına ne gider, yanında ne yenir? Közlenmiş domates-biber, turşu, midye dolma ve pilav: kokorecin ağırlığını dengeleyen eşlikçiler ve sofra önerileri.",
    h1: "Kokoreç yanına ne gider?",
    ozet: "Közlenmiş domates-biber, turşu, midye dolma ve pilav: kokoreci dengeleyen eşlikçiler, pek yakışmayanlar ve kişi sayısına göre sofra önerileri.",
    tarih: "2026-12-09",
    etiket: "Sipariş rehberi",
    okumaDakika: 4,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-06.jpg",
    alt: "Kokology kokoreç ekmek arası, yanında turşu ve şalgam — Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Kokorecin yanına ne içileceğini ayrı bir yazıda konuştuk: ayran mı, şalgam mı? Bu yazı tabağın geri kalanı için. Kokoreç tek başına da yeter ama iyi bir eşlikçi onu atıştırmalıktan sofraya çevirir."},
      {tip: "baslik", metin: "Neden bir eşlikçi gerekir?"},
      {tip: "paragraf", metin: "Kokoreç yoğun bir lezzettir: yağlı, baharatlı, ateş kokulu. Yanına gelen şeyin işi bu yoğunluğu dengelemektir. Üç yoldan biriyle yapar:"},
      {tip: "liste", ogeler: ["Ekşilikle: Turşu ve limon yağı keser, ağızdaki ağırlığı alır.", "Tatlılıkla: Közlenmiş domates ve biberin hafif tatlılığı baharatı yumuşatır.", "Doygunlukla: Pilav ya da ekmek, kokoreci tam bir öğüne çevirir."]},
      {tip: "baslik", metin: "Közlenmiş domates ve biber"},
      {tip: "paragraf", metin: "Kokology'de ekmek arası kokorecin yanına közlenmiş domates ve biber gider. Sebzeyi kokorecin içine karıştırmıyoruz, yanına veriyoruz; çünkü sebzenin suyu kokorecin çıtırlığını alır. Ayrı gelince her lokmada ikisini istediğiniz oranda birleştirirsiniz."},
      {tip: "baslik", metin: "Turşu"},
      {tip: "paragraf", metin: "Turşu, kokorecin en eski ortaklarından biridir. Ekşiliği yağı keser, bir sonraki lokmayı ilki kadar iştahlı yapar. Turşuyu içmeyi sevenler için turşu suyu da kokoreçle sık eşleşen bir seçenek; bizde 90 ₺."},
      {tip: "baslik", metin: "Midye dolma"},
      {tip: "paragraf", metin: "Gece sofrasının klasik ikilisi. Limonlu midye, kokorecin ağırlığına karşı ferah kalır. 10'lu bir tabak (250 ₺) iki kişinin kokorecine yanında rahatça yeter. Kalabalıksanız 50'lik kova (1150 ₺) ortaya konur."},
      {tip: "baslik", metin: "Pilav"},
      {tip: "paragraf", metin: "Kokoreci masa yemeğine çevirmek isteyenler için. Porsiyon kokoreç (800 ₺), yanında pilav ve közlemeyle tabakta tam bir öğün olur. Tek tabakta ikisini birden isteyenler için Kokoreçli Pilav (470 ₺) var; kokoreç yemeyen arkadaşınız için Tavuklu Pilav (200 ₺)."},
      {tip: "baslik", metin: "Yanına pek yakışmayanlar"},
      {tip: "liste", ogeler: ["İkinci bir yağlı yiyecek: Kızartma gibi ağır bir eşlikçi, kokorecin ağırlığını ikiye katlar.", "Ketçap, mayonez gibi soslar: Kekik ve pul biberin kokusunu bastırır. Kokorecin tadının yarısı baharattadır.", "Kremalı, sütlü tatlılar hemen arkasından: Yağlı bir öğünün üstüne mideyi yorar."]},
      {tip: "baslik", metin: "Kişi sayısına göre sofra önerileri"},
      {tip: "liste", ogeler: ["Tek kişi: Yarım kokoreç (380 ₺), yanında közleme, bir ayran.", "İki kişi: Tam kokoreç (740 ₺) ortaya, 10'lu midye (250 ₺), ayran ve şalgam.", "Dört kişi: İki tam kokoreç, bir Kokoreçli Pilav (470 ₺) ve 50'lik midye kovası (1150 ₺).", "Kokoreç yemeyen varsa: Çeyrek köfte (200 ₺) ya da yarım sucuk (350 ₺) aynı ocaktan gelir."]},
      {tip: "paragraf", metin: "Fiyatlar Nilüfer Ataevler dükkânı içindir; güncel liste her zaman menü sayfamızda."},
      {tip: "alinti", metin: "Kokoreç tek başına da yeter; iyi bir eşlikçi onu sofraya çevirir."}
    ],
    ilgili: [
      { href: "/blog/kokorec-yanina-ne-icilir", label: "Kokoreç yanına ne içilir?" },
      { href: "/menu/kokorec", label: "Kokoreç fiyatları" },
      { href: "/blog/kokorec-mi-kofte-mi-sucuk-mu", label: "Kokoreç mi, köfte mi, sucuk mu?" }
    ]
  },
  {
    slug: "ayakustu-kokorec-ekmek-arasi-kokorec",
    title: "Ayaküstü Kokoreç: Ekmek Arası Kokoreç Rehberi | Kokology Bursa",
    description: "Ayaküstü kokoreç nasıl yenir, hangi boy doyurur, ekmek arası kokoreç dağılmadan nasıl tutulur? Tezgâhta, yolda ya da arabada kokoreç yerken işe yarayan bilgiler.",
    h1: "Ayaküstü kokoreç: ekmek arası kokoreç nasıl yenir?",
    ozet: "Ayaküstüne hangi boy uygun, ekmek arası kokoreç dağılmadan nasıl yenir, arabada yerken nelere dikkat edilir ve beklemeden almanın yolu.",
    tarih: "2026-12-16",
    etiket: "Sipariş rehberi",
    okumaDakika: 4,
    image: "/images/urun/kokology-kokorec-ekmek-arasi-bursa-nilufer-03.jpg",
    alt: "Kâğıda sarılı ekmek arası kokoreç, ayaküstü servis — Kokology Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Kokoreç aslında ayaküstü doğmuş bir yemek: bir ocak, bir tezgâh, sıcak ekmek ve birkaç dakika. Oturup yemenin de keyfi var ama çoğu kişi kokoreci yolda, işe giderken ya da gece eve dönerken alır. Bu yazı o birkaç dakikayı en iyi şekilde geçirmek için."},
      {tip: "baslik", metin: "Ayaküstü kokoreç ne demek?"},
      {tip: "paragraf", metin: "Masaya oturmadan, tezgâhtan alınıp ayakta ya da yolda yenen ekmek arası kokoreçtir. Sipariş anında şişten kesilir, doğranır, baharatlanır ve sıcak ekmeğin arasına girer. Hızlıdır, ama aceleye gelmiş bir yemek değildir; tadı en iyi olduğu an tezgâhtan çıktığı ilk dakikalardır."},
      {tip: "baslik", metin: "Ayaküstüne hangi boy uygun?"},
      {tip: "liste", ogeler: ["Çeyrek kokoreç (230 ₺): Tek elde rahat tutulur. Ara öğün, atıştırma.", "Yarım kokoreç (380 ₺): Bir öğün. Ayaküstü yenebilir ama iki elle tutmak gerekir.", "Üç çeyrek (580 ₺): İyi acıkmışlar için. Ayaküstü sınırında; arabada yemeye uygun değil.", "Tam ve porsiyon kokoreç: Ayaküstü için ağır. Oturarak ya da paylaşarak yemek daha keyifli."]},
      {tip: "paragraf", metin: "Boyların tam karşılığını \"Çeyrek, yarım, tam kokoreç ne demek?\" yazımızda anlattık."},
      {tip: "baslik", metin: "Ekmek arası kokoreç dağılmadan nasıl yenir?"},
      {tip: "liste", ogeler: ["Kâğıdı çıkarmayın: Ekmeği kâğıdıyla tutun, yedikçe kâğıdı aşağı sıyırın.", "İlk lokmayı uçtan alın: Ortadan başlarsanız kokoreç yanlardan dökülür.", "Ekmeği hafif bastırın: Sıcak ekmek bastırınca kokoreci içinde tutar.", "Baharatı baştan söyleyin: Acı sevmiyorsanız \"az pul biber\" demek yeter; kekik ve pul biber servis anında eklenir.", "Peçeteyi iki tane alın: Biri eller, biri ağız için."]},
      {tip: "baslik", metin: "Arabada ya da yolda yiyecekseniz"},
      {tip: "paragraf", metin: "Kokoreç beklemeyi sevmez. Paketi kapalı tutarsanız ekmeğin içinde buhar birikir ve ekmek yumuşar; mümkünse ilk on dakika içinde yiyin. Arabada yiyecekseniz çeyrek ya da yarımı tercih edin, yanına kapaklı bir içecek alın. Ayran ya da şalgam kokorecin ağırlığını dengeler."},
      {tip: "baslik", metin: "Ayaküstü mü, oturarak mı?"},
      {tip: "paragraf", metin: "Kokology'de ikisi de var. Acelesi olan tezgâhtan alıp gidiyor; vakti olan içerideki oturma alanına ya da açık hava bölümüne geçiyor. Otopark ücretsiz, bu yüzden arabayla gelip ayaküstü almak da kolay. Yolunuz uzun değilse 0531 715 11 95'i arayıp siparişinizi önceden verirseniz geldiğinizde hazır olur."},
      {tip: "paragraf", metin: "Adres: Yılmaz Akkılıç Cd. No:18/A, Ataevler, Nilüfer / Bursa. Her gün 11.00 ile 03.00 arası açığız."},
      {tip: "alinti", metin: "En iyi kokoreç lokması, tezgâhtan çıktığı ilk dakikadadır."}
    ],
    ilgili: [
      { href: "/blog/ceyrek-yarim-tam-kokorec-ne-demek", label: "Çeyrek, yarım, tam kokoreç ne demek?" },
      { href: "/blog/kokorec-baharati-ve-ekmegi", label: "Kokoreç baharatı ve ekmeği" },
      { href: "/blog/nilufer-ataevler-gece-acik-kokorec", label: "Nilüfer ve Ataevler'de gece açık kokoreç" }
    ]
  },
  {
    slug: "midye-siparis-kalabalik-sofra-rehberi",
    title: "Bursa Midye Siparişi: Kalabalık Sofra Rehberi | Kokology Bursa",
    description: "Bursa'da midye dolma siparişi nasıl verilir, kaç kişiye kaç midye, 50'lik kova kime yeter? Yılbaşı ve maç gecesi gibi kalabalık sofralar için midye ve kokoreç hesabı.",
    h1: "Midye siparişi: kalabalık sofra için rehber",
    ozet: "Midye dolma siparişi nasıl verilir, kaç kişiye kaç midye gerekir, kova mı tabak mı ve yılbaşı ya da maç gecesi için hazır sofra hesapları.",
    tarih: "2026-12-23",
    etiket: "Sipariş rehberi",
    okumaDakika: 4,
    image: "/images/urun/kokology-midye-dolma-bursa-nilufer-04.jpg",
    alt: "Kalabalık sofra için midye dolma, limonla — Kokology Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Yılbaşı gecesi, maç akşamı ya da evde toplanan bir arkadaş grubu: sofraya midye gelecekse asıl soru \"kaç tane?\" olur. Az gelirse tartışma çıkar, çok gelirse midye beklemeye kalır ki midyenin en sevmediği şey beklemektir. Bu yazıda midye siparişini ve kalabalık sofra hesabını pratik şekilde topladık."},
      {tip: "baslik", metin: "Midye siparişi nasıl verilir?"},
      {tip: "liste", ogeler: ["Yemek uygulamaları: Trendyol Yemek ya da Yemeksepeti'nde \"Kokology\" diye aratın. Teslimat bölgesi ve süre adresinize göre görünür.", "Telefonla gel-al: 0531 715 11 95'i arayın, siparişinizi söyleyin, geldiğinizde hazır olsun.", "Dükkândan: Ataevler'deki tezgâhtan doğrudan alabilirsiniz. Otopark ücretsiz."]},
      {tip: "paragraf", metin: "Uygulamadaki fiyatlar platform koşullarına göre dükkân fiyatından farklı olabilir. Aşağıdaki fiyatlar dükkân menüsüne göredir."},
      {tip: "baslik", metin: "Kaç kişiye kaç midye?"},
      {tip: "liste", ogeler: ["Midye yanında kokoreç ya da köfte varsa: kişi başı 5–6 tane yeterli.", "Midye atıştırmalık olarak tek başınaysa: kişi başı 8–10 tane.", "Midye öğünün kendisiyse: kişi başı 15–20 tane."]},
      {tip: "paragraf", metin: "Bu sayılar genel alışkanlıklara göre; midyeyi çok seven biri varsa hesaba bir tabak ekleyin. Midyenin kalorisi ve bir öğünde kaç tane yendiği hakkında ayrı bir yazımız da var."},
      {tip: "baslik", metin: "Kova mı, tabak mı?"},
      {tip: "liste", ogeler: ["10'lu tabak: 250 ₺. İki kişinin kokorecine eşlik eder.", "50'lik kova: 1150 ₺. Beş tane 10'lu tabakla (1250 ₺) aynı sayıda midye, 100 ₺ daha hesaplı.", "Tane: 25 ₺. Tabağı tamamlamak ya da tadına bakmak için."]},
      {tip: "paragraf", metin: "Kabaca hesap: kalabalık 6 kişiyi geçiyorsa ve yanında başka yemek de varsa bir kova yeter. Midye sofranın asıl yıldızıysa her 3 kişiye bir kova düşünün."},
      {tip: "baslik", metin: "Kalabalık sofrada kokoreç hesabı"},
      {tip: "liste", ogeler: ["Tam kokoreç (740 ₺) ortaya konduğunda iki kişiye yeter.", "Herkes kendi kokorecini istiyorsa çeyrek (230 ₺) ya da yarım (380 ₺) daha kolay paylaştırılır.", "Ekmeksiz, tabakta isteyenler için porsiyon kokoreç (800 ₺).", "Eve götürüp kendi sofranızda dilimlemek isterseniz şişte pişmiş kokoreci dilim dilim ya da kilo hesabıyla da satıyoruz; miktar ve fiyat için arayın."]},
      {tip: "baslik", metin: "Hazır sofra hesapları"},
      {tip: "liste", ogeler: ["4 kişilik maç gecesi: 2 tam kokoreç (1480 ₺) + 2 tabak 10'lu midye (500 ₺) + ayran ve şalgam.", "6 kişilik ev toplantısı: 3 tam kokoreç (2220 ₺) + 50'lik kova (1150 ₺) + 1 Kokoreçli Pilav (470 ₺).", "10 kişilik yılbaşı sofrası: 5 tam kokoreç (3700 ₺) + 2 kova midye (2300 ₺); kokoreç yemeyenler için köfte ya da Tavuklu Pilav (200 ₺)."]},
      {tip: "baslik", metin: "Siparişi ne zaman vermeli?"},
      {tip: "paragraf", metin: "Kalabalık siparişleri önceden telefonla bildirmenizi öneririz; özellikle yılbaşı gibi yoğun gecelerde hem uygulamalarda teslimat süresi uzayabilir hem de dükkân kalabalık olur. Özel günlerde çalışma saatleri değişebileceği için gelmeden önce aramak en sağlamı."},
      {tip: "paragraf", metin: "Midye geldiğinde bekletmeyin: limonunu sıkın, sıcak ortamda saatlerce açıkta bırakmayın ve aynı akşam tüketin. Artan midyeyi ertesi güne saklamayı önermiyoruz."},
      {tip: "alinti", metin: "Kalabalık sofrada midye tek tek sayılmaz; kova ortaya konur."}
    ],
    ilgili: [
      { href: "/siparis", label: "Paket sipariş: Trendyol ve Yemeksepeti" },
      { href: "/blog/midye-dolma-kac-kalori-kac-tane-yenir-fiyatlari", label: "Midye dolma kaç kalori, kaç tane yenir?" },
      { href: "/blog/bursa-kokorec-siparis-paket-kokorec", label: "Bursa'da kokoreç siparişi" }
    ]
  },
  {
    slug: "kokorec-nasil-temizlenir-iyi-kokorec-nasil-anlasilir",
    title: "Kokoreç Nasıl Temizlenir, İyisi Nasıl Anlaşılır? | Kokology Bursa",
    description: "Kokoreç bağırsağı nasıl temizlenir, evde temizlenir mi? Temizlikten pişirmeye iyi kokoreci kötüsünden ayıran adımlar ve tezgâhta müşterinin bakabileceği işaretler.",
    h1: "Kokoreç nasıl temizlenir, iyi kokoreç nasıl anlaşılır?",
    ozet: "Bağırsağın temizlenmesi adım adım, evde yapılır mı, temizlikten sonra neler önemli ve tezgâhta iyi kokoreci gösteren işaretler.",
    tarih: "2026-12-30",
    etiket: "Temel bilgi",
    okumaDakika: 5,
    image: "/images/urun/kokology-yarim-atom-uykuluklu-kokorec-bursa-nilufer-01.jpg",
    alt: "Odun ateşinde pişmiş, doğranmış kokoreç — Kokology Bursa Nilüfer Ataevler",
    bloklar: [
      {tip: "paragraf", metin: "Kokorecin itibarı temizlikle başlar. İnsanların aklındaki soru işaretlerinin çoğu \"bu iyi temizlenmiş mi?\" sorusundan gelir. \"Kokoreç sağlıklı mı?\" yazımızda konuya kısaca değinmiştik; burada temizliğin nasıl yapıldığını ve dışarıda yerken iyi kokoreci nasıl anlayabileceğinizi adım adım anlatıyoruz."},
      {tip: "not", metin: "Bu yazı genel bilgi içindir. Evde hazırlık yapacaksanız kokoreç malzemesini güvenilir, kayıtlı bir kasaptan alın."},
      {tip: "baslik", metin: "Kokoreç neyden yapılır, kısaca"},
      {tip: "paragraf", metin: "Kokoreç, kuzu bağırsağının şişe sarılıp ateşte uzun süre çevrilerek pişirilmesiyle yapılır. Hangi hayvanın hangi kısmının kullanıldığını \"Kokoreç hangi hayvandan yapılır?\" yazımızda ayrıntılı anlattık. Temizliğin konusu, şişe sarılan bu ince bağırsaktır."},
      {tip: "baslik", metin: "Kokoreç bağırsağı nasıl temizlenir?"},
      {tip: "paragraf", metin: "Ustadan ustaya küçük farklar olsa da temel adımlar aynıdır:"},
      {tip: "liste", ogeler: ["Ters çevirme: İnce bağırsak ince bir çubuk ya da şiş yardımıyla ters çevrilir, iç yüzey dışa gelir.", "Ayıklama: İçte kalan kalıntılar ve fazla yağ elle, sabırla sıyrılır.", "Yıkama: Bol, akan suyla defalarca yıkanır. Bu aşamada acele etmek sonradan telafi edilemez.", "Bekletme: Birçok usta bağırsağı tuzlu, sirkeli ya da limonlu suda bir süre bekletip yeniden durular. Amaç kalan kokuyu ve kalıntıyı almaktır.", "Kontrol: Su berrak akana ve keskin koku tamamen gidene kadar işlem tekrarlanır.", "Soğukta saklama: Temizlenen bağırsak şişe sarılana kadar soğukta tutulur."]},
      {tip: "baslik", metin: "Evde kokoreç temizlenir mi?"},
      {tip: "paragraf", metin: "Temizlenir ama zahmetli bir iştir ve mutfakta dikkat ister. Çiğ bağırsakla çalışılan tezgâh, bıçak ve kaplar diğer yiyeceklerden ayrı tutulmalı, iş bitince sıcak su ve deterjanla iyice temizlenmelidir. Çoğu kişi bu yüzden kasaptan temizlenmiş hâlde almayı tercih eder. Evde pişirmeyle ilgili ipuçlarını \"Evde kokoreç nasıl pişirilir?\" yazımızda bulabilirsiniz."},
      {tip: "baslik", metin: "Temizlik tek başına yetmez"},
      {tip: "paragraf", metin: "İyi temizlenmiş bağırsak, iyi kokorecin yalnızca ilk adımıdır. Ardından şişe sıkı ve düzgün sarılması, ocağa girene kadar soğukta beklemesi ve ateşte yeterince uzun çevrilmesi gerekir. Kokoreç saatlerce, dışı kızarıp içi tamamen pişene kadar döner; çok harlı ateşte dışı yanar içi çiğ kalır, ölü ateşte kurur. Aradaki dengeyi kurmak ustanın işidir."},
      {tip: "baslik", metin: "Tezgâhta iyi kokoreç nasıl anlaşılır?"},
      {tip: "liste", ogeler: ["Koku: İyi kokoreç ateş ve baharat kokar. Ağır, ekşi ya da keskin bir koku kötü işaret.", "Görünür ocak: Ateşini ve şişini saklamayan tezgâh, ne pişirdiğini de saklamıyordur.", "Sipariş anında doğrama: Kokoreç önceden doğranıp bekletilmemeli; siz söyleyince şişten kesilmeli.", "Kesit: Doğranan parçaların dışı kızarmış, içi pişmiş olmalı. Lastik gibi sert ya da pembe, sulu parça olmamalı.", "Tezgâhın düzeni: Tahta, satır ve tezgâh göz önünde ve temiz olmalı.", "Sürüm: Kalabalık tezgâhta şiş hızlı tükenir, kokoreç beklemez."]},
      {tip: "baslik", metin: "Bizde nasıl?"},
      {tip: "paragraf", metin: "Kokology'de kokoreç odun ateşinde çevrilir, ocak göz önündedir. Sipariş verdiğinizde şişten kesilir, tezgâhta doğranır; kekik ve pul biber o anda eklenir ve kokoreç sıcak ekmekle gelir. Merak ettiğiniz bir şey olursa tezgâhtaki ustaya sormaktan çekinmeyin. Ataevler'de, her gün 11.00 ile 03.00 arası açığız."},
      {tip: "alinti", metin: "Kokorecin tadı ateşte pişer, güveni temizlikte."}
    ],
    ilgili: [
      { href: "/blog/kokorec-saglikli-mi", label: "Kokoreç sağlıklı mı?" },
      { href: "/blog/kokorec-nedir-nasil-yapilir", label: "Kokoreç nedir, nasıl yapılır?" },
      { href: "/blog/kokorec-hangi-hayvandan-yapilir", label: "Kokoreç hangi hayvandan yapılır?" }
    ]
  }
];

export const blogSayfa = {
  title: "Blog — Kokoreç ve Bursa Sokak Lezzetleri | Kokology",
  description:
    "Kokoreç nedir, nasıl yapılır, kaç kalori, Bursa'da nerede yenir? Kokoreç ve sokak lezzetleri üzerine yazılar.",
  breadcrumb: "Blog",
  eyebrow: "Yazılar",
  h1: "Kokoreç üzerine",
  lead: "En çok sorulan sorular, sipariş rehberleri ve Bursa'da kokoreç. Kısa, işe yarar, abartısız.",
  bosMesaj: "Henüz yazı yok.",
};

/** Derlemede önceden üretilecek yazılar; ileri tarihliler kendi günlerinde istekle üretilir. */
export const yaziSluglari = yazilar
  .filter((y) => yayinTarihiGeldi(y.tarih))
  .map((y) => y.slug);

export function yaziBul(slug: string) {
  return yazilar.find((y) => y.slug === slug) ?? null;
}
