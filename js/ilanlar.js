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

let basvuruldu = false;
let kontenjan = 3;

const ilanKutusu = document.querySelector("#gunun-ilani");
const basvurDugmesi = document.querySelector("#basvur");
const basvuruYazisi = document.querySelector("#basvuruDurumu");
const kontenjanYazisi = document.querySelector("#kontenjan");

basvurDugmesi.addEventListener("click", function () {
    if (basvuruldu === false) {
        basvuruldu = true;
        kontenjan = kontenjan - 1;
        kontenjanYazisi.textContent = kontenjan;
        ilanKutusu.classList.add("basvuruldu");
        basvurDugmesi.textContent = "Başvuruyu geri çek";
        basvuruYazisi.textContent = "Başvurunuz alındı.";
    } else {
        basvuruldu = false;
        kontenjan = kontenjan + 1;
        kontenjanYazisi.textContent = kontenjan;
        ilanKutusu.classList.remove("basvuruldu");
        basvurDugmesi.textContent = "Başvur";
        basvuruYazisi.textContent = "Henüz başvurmadınız.";
    }
});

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

const tablo = document.querySelector("tbody");
const temizleDugmesi = document.querySelector("#temizle");
const kayitliIlanlar = localStorage.getItem("ilanlar");

if (kayitliIlanlar !== null) {
    const ilanlar = JSON.parse(kayitliIlanlar);

    for (let i = 0; i < ilanlar.length; i++) {
        const ilan = ilanlar[i];
        const satir = document.createElement("tr");
        const hucreler = [
            ilan.baslik + " (" + ilan.kisi + " kişi)",
            ilan.kategori,
            ilan.konum,
            ilan.ucret + " TL/gün",
            ilan.tarih
        ];

        for (let k = 0; k < hucreler.length; k++) {
            const hucre = document.createElement("td");
            hucre.textContent = hucreler[k];
            satir.appendChild(hucre);
        }

        tablo.prepend(satir);
    }
}

temizleDugmesi.addEventListener("click", function () {
    localStorage.removeItem("ilanlar");
    location.reload();
});
