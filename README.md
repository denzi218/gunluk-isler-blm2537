# Günlük İşler

BLM2537 Ağ Tabanlı Programlamaya Giriş dönem projesi. Günlük ve kısa süreli iş ilanlarının listelendiği, ilan verilebilen bir web sitesi.

## Nasıl çalıştırılır

1. VS Code ile proje klasörünü açın (File > Open Folder)
2. VS Code eklenti panelinden **Live Server** eklentisini kurun (yoksa)
3. `index.html` dosyasını açın, sağ alttaki **Go Live** düğmesine basın
4. Tarayıcıda `http://127.0.0.1:5500/index.html` açılır

Sunucu veya veritabanı gerekmez; HTML, CSS ve JavaScript ile çalışır.

## Sayfalar

- `index.html` — Ana sayfa
- `ilanlar.html` — İlan listesi (tablo), günün ilanı ve kazanç hesaplama
- `ilan-ver.html` — İlan verme formu ve kişi sayacı
- `hakkimizda.html` — Hakkımızda
- `iletisim.html` — İletişim

## JavaScript dosyaları

- `js/uygulama.js` — Karanlık mod düğmesi (5 sayfada ortak)
- `js/ilanlar.js` — Günün ilanı: favori, başvur, kalan kontenjan, kazanç hesaplama; localStorage'daki ilanları tabloya ekleme ve silme
- `js/ilan-ver.js` — "Kaç kişi aranıyor?" sayacı (1 ile 10 arası, uyarı mesajlı), tahmini bütçe hesaplama, form doğrulama ve localStorage ile ilan kaydetme
- `js/hakkimizda.js` — "Nasıl çalışır?" bölümünü göster / gizle

## Kullanılan teknolojiler

- HTML5 (semantik etiketler)
- CSS3 (Flexbox, Grid, CSS değişkenleri, medya sorguları)
- JavaScript (DOM, olaylar, if/else, form doğrulama, localStorage)

## Haftalık değişiklikler

- **Hafta 3:** Tabloda satır hover rengi, 3 yeni örnek ilan, telefonda küçük tablo yazısı ve kaydırma ipucu, form etiketleri kalın.
- **Hafta 4-5:** JavaScript'e giriş. Karanlık mod, favori düğmesi, kişi sayacı, göster/gizle bölümü.
- **Hafta 6:** Günün ilanına başvur düğmesi, kazanç hesaplama, kişi sayacına 1-10 sınırı ve uyarı mesajı, ilan tarihleri güncellendi.
- **Hafta 7:** İlan-ver formuna JavaScript ile doğrulama (başlık, konum, ücret, tarih, e-posta) ve localStorage ile ilan kaydetme. Kaydedilen ilanlar ilanlar tablosunda listeleniyor, "Eklenen ilanları sil" düğmesiyle temizlenebiliyor. Günün ilanına kalan kontenjan, ilan-ver sayfasına tahmini bütçe hesabı eklendi. Kodlardaki yorum satırları kaldırıldı.
