// Kaç kişi aranıyor sayacı
let kisi = 1;

const kisiYazisi = document.querySelector("#kisi");
const kisiArtir = document.querySelector("#kisiArtir");
const kisiAzalt = document.querySelector("#kisiAzalt");
const kisiSifirla = document.querySelector("#kisiSifirla");

kisiArtir.addEventListener("click", function () {
    kisi = kisi + 1;
    kisiYazisi.textContent = kisi;
});

kisiAzalt.addEventListener("click", function () {
    if (kisi > 1) {
        kisi = kisi - 1;
        kisiYazisi.textContent = kisi;
    }
});

kisiSifirla.addEventListener("click", function () {
    kisi = 1;
    kisiYazisi.textContent = kisi;
});
