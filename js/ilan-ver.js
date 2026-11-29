// Kaç kişi aranıyor sayacı (1 ile 10 arası)
let kisi = 1;

const kisiYazisi = document.querySelector("#kisi");
const kisiUyari = document.querySelector("#kisiUyari");
const kisiArtir = document.querySelector("#kisiArtir");
const kisiAzalt = document.querySelector("#kisiAzalt");
const kisiSifirla = document.querySelector("#kisiSifirla");

kisiArtir.addEventListener("click", function () {
    if (kisi < 10) {
        kisi = kisi + 1;
        kisiYazisi.textContent = kisi;
        kisiUyari.textContent = "";
    } else {
        kisiUyari.textContent = "En fazla 10 kişi aranabilir.";
    }
});

kisiAzalt.addEventListener("click", function () {
    if (kisi > 1) {
        kisi = kisi - 1;
        kisiYazisi.textContent = kisi;
        kisiUyari.textContent = "";
    } else {
        kisiUyari.textContent = "En az 1 kişi aranmalıdır.";
    }
});

kisiSifirla.addEventListener("click", function () {
    kisi = 1;
    kisiYazisi.textContent = kisi;
    kisiUyari.textContent = "";
});
