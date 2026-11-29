// Günün ilanı için favori düğmesi
let favori = 12;
let favorilendi = false;

const favoriDugmesi = document.querySelector("#favori");
const favoriYazisi = document.querySelector("#favoriSayisi");

favoriDugmesi.addEventListener("click", function () {
    if (favorilendi === false) {
        favori = favori + 1;
        favorilendi = true;
        favoriDugmesi.textContent = "♥ Favoride";
    } else {
        favori = favori - 1;
        favorilendi = false;
        favoriDugmesi.textContent = "♡ Favorile";
    }
    favoriYazisi.textContent = favori + " kişi favoriledi";
});

// Günün ilanına başvur düğmesi
let basvuruldu = false;

const ilanKutusu = document.querySelector("#gunun-ilani");
const basvurDugmesi = document.querySelector("#basvur");
const basvuruYazisi = document.querySelector("#basvuruDurumu");

basvurDugmesi.addEventListener("click", function () {
    if (basvuruldu === false) {
        basvuruldu = true;
        ilanKutusu.classList.add("basvuruldu");
        basvurDugmesi.textContent = "Başvuruyu geri çek";
        basvuruYazisi.textContent = "Başvurunuz alındı.";
    } else {
        basvuruldu = false;
        ilanKutusu.classList.remove("basvuruldu");
        basvurDugmesi.textContent = "Başvur";
        basvuruYazisi.textContent = "Henüz başvurmadınız.";
    }
});

// Kazanç hesaplama (günlük ücret x gün sayısı)
const gunlukUcret = 800;
let gun = 1;

const gunYazisi = document.querySelector("#gun");
const toplamYazisi = document.querySelector("#toplam");
const gunArtir = document.querySelector("#gunArtir");
const gunAzalt = document.querySelector("#gunAzalt");

gunArtir.addEventListener("click", function () {
    if (gun < 7) {
        gun = gun + 1;
        gunYazisi.textContent = gun;
        toplamYazisi.textContent = gun * gunlukUcret + " TL";
    }
});

gunAzalt.addEventListener("click", function () {
    if (gun > 1) {
        gun = gun - 1;
        gunYazisi.textContent = gun;
        toplamYazisi.textContent = gun * gunlukUcret + " TL";
    }
});
