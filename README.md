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
- `ilanlar.html` — İlan listesi (tablo)
- `ilan-ver.html` — İlan verme formu
- `hakkimizda.html` — Hakkımızda
- `iletisim.html` — İletişim

## Kullanılan teknolojiler

- HTML5 (semantik etiketler)
- CSS3 (Flexbox, Grid, medya sorguları ile mobil uyum)
- JavaScript (ileriki haftalarda eklenecek: form doğrulama, localStorage ile ilan ekleme/silme/güncelleme)

## Haftalık değişiklikler

- **Hafta 3:** İlan tablosunda satır üzerine gelince renk değişimi (`tbody tr:hover`), tabloya 3 yeni örnek ilan, telefon görünümünde (600px altı) daha küçük tablo yazısı ve "yana kaydırın" ipucu, form etiketlerinin kalın yapılması, kartlarda hover gölgesi, telefonda tam genişlik gönder düğmesi.
