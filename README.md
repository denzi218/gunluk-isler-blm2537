# Günlük İşler

BLM2537 Ağ Tabanlı Programlamaya Giriş dönem projesi. Günlük ve kısa süreli iş ilanlarının listelendiği, ilan verilebilen bir web sitesi.

## Nasıl çalıştırılır

1. VS Code ile proje klasörünü açın (File > Open Folder)
2. VS Code eklenti panelinden **Live Server** eklentisini kurun (yoksa)
3. `index.html` dosyasını açın, sağ alttaki **Go Live** düğmesine basın
4. Tarayıcıda `http://127.0.0.1:5500/index.html` açılır

Sunucu veya veritabanı gerekmez; sadece HTML, CSS ve (ileride) JavaScript ile çalışır.

## Sayfalar

- `index.html` — Ana sayfa
- `ilanlar.html` — İlan listesi (tablo) ve günün ilanı
- `ilan-ver.html` — İlan verme formu ve kişi sayacı
- `hakkimizda.html` — Hakkımızda
- `iletisim.html` — İletişim

## JavaScript dosyaları

- `js/uygulama.js` — Karanlık mod düğmesi (5 sayfada ortak)
- `js/ilanlar.js` — Günün ilanı için favori düğmesi
- `js/ilan-ver.js` — "Kaç kişi aranıyor?" sayacı (artır, azalt, sıfırla)
- `js/hakkimizda.js` — "Nasıl çalışır?" bölümünü göster / gizle

## Kullanılan teknolojiler

- HTML5 (semantik etiketler)
- CSS3 (Flexbox, Grid, medya sorguları ile mobil uyum)
- JavaScript (DOM, tıklama olayları, if/else; form doğrulama ve localStorage ile ilan ekleme/silme/güncelleme ileriki haftalarda eklenecek)

## Haftalık değişiklikler

- **Hafta 3:** İlan tablosunda satır üzerine gelince renk değişimi (`tbody tr:hover`), tabloya 3 yeni örnek ilan, telefon görünümünde (600px altı) daha küçük tablo yazısı ve "yana kaydırın" ipucu, form etiketlerinin kalın yapılması, kartlarda hover gölgesi, telefonda tam genişlik gönder düğmesi.
- **Hafta 4-5:** JavaScript'e giriş. Karanlık mod düğmesi (tüm sayfalar, `body.karanlik` sınıfı ve CSS değişkenleri), ilanlar sayfasında favori düğmesi, ilan ver sayfasında kişi sayacı, hakkımızda sayfasında göster/gizle bölümü. Telefonda tam genişlik düğme kuralı sadece form düğmelerine daraltıldı.
