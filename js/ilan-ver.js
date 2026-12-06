let kisi = 1;
let calismaGunu = 1;
const gunlukUcret = 800;

const kisiYazisi = document.querySelector("#kisi");
const kisiUyari = document.querySelector("#kisiUyari");
const kisiArtir = document.querySelector("#kisiArtir");
const kisiAzalt = document.querySelector("#kisiAzalt");
const kisiSifirla = document.querySelector("#kisiSifirla");
const gunYazisi = document.querySelector("#calismaGunu");
const butceYazisi = document.querySelector("#butce");
const calismaArtir = document.querySelector("#calismaArtir");
const calismaAzalt = document.querySelector("#calismaAzalt");

kisiArtir.addEventListener("click", function () {
    if (kisi < 10) {
        kisi = kisi + 1;
        kisiYazisi.textContent = kisi;
        kisiUyari.textContent = "";
        butceYazisi.textContent = kisi * calismaGunu * gunlukUcret + " TL";
    } else {
        kisiUyari.textContent = "En fazla 10 kişi aranabilir.";
    }
});

kisiAzalt.addEventListener("click", function () {
    if (kisi > 1) {
        kisi = kisi - 1;
        kisiYazisi.textContent = kisi;
        kisiUyari.textContent = "";
        butceYazisi.textContent = kisi * calismaGunu * gunlukUcret + " TL";
    } else {
        kisiUyari.textContent = "En az 1 kişi aranmalıdır.";
    }
});

kisiSifirla.addEventListener("click", function () {
    kisi = 1;
    kisiYazisi.textContent = kisi;
    kisiUyari.textContent = "";
    butceYazisi.textContent = kisi * calismaGunu * gunlukUcret + " TL";
});

calismaArtir.addEventListener("click", function () {
    if (calismaGunu < 30) {
        calismaGunu = calismaGunu + 1;
        gunYazisi.textContent = calismaGunu;
        butceYazisi.textContent = kisi * calismaGunu * gunlukUcret + " TL";
    }
});

calismaAzalt.addEventListener("click", function () {
    if (calismaGunu > 1) {
        calismaGunu = calismaGunu - 1;
        gunYazisi.textContent = calismaGunu;
        butceYazisi.textContent = kisi * calismaGunu * gunlukUcret + " TL";
    }
});

const form = document.querySelector("#ilanFormu");
const baslik = document.querySelector("#baslik");
const kategori = document.querySelector("#kategori");
const konum = document.querySelector("#konum");
const ucret = document.querySelector("#ucret");
const tarih = document.querySelector("#tarih");
const eposta = document.querySelector("#eposta");
const formHata = document.querySelector("#formHata");
const formBasari = document.querySelector("#formBasari");

form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    formHata.textContent = "";
    formBasari.textContent = "";

    if (baslik.value.trim().length < 3) {
        formHata.textContent = "İş başlığı en az 3 karakter olmalıdır.";
    } else if (konum.value.trim() === "") {
        formHata.textContent = "Konum boş bırakılamaz.";
    } else if (Number(ucret.value) <= 0) {
        formHata.textContent = "Ücret 0'dan büyük bir sayı olmalıdır.";
    } else if (tarih.value === "") {
        formHata.textContent = "Çalışma tarihini seçin.";
    } else if (eposta.value.includes("@") === false) {
        formHata.textContent = "Geçerli bir e-posta adresi girin.";
    } else {
        let ilanlar = [];
        const kayitli = localStorage.getItem("ilanlar");
        if (kayitli !== null) {
            ilanlar = JSON.parse(kayitli);
        }

        const parcalar = tarih.value.split("-");
        const yeniIlan = {
            baslik: baslik.value.trim(),
            kategori: kategori.options[kategori.selectedIndex].text,
            konum: konum.value.trim(),
            ucret: Number(ucret.value),
            tarih: parcalar[2] + "." + parcalar[1] + "." + parcalar[0],
            kisi: kisi,
            eposta: eposta.value.trim()
        };

        ilanlar.push(yeniIlan);
        localStorage.setItem("ilanlar", JSON.stringify(ilanlar));

        formBasari.textContent = "İlanınız kaydedildi. İlanlar sayfasında görebilirsiniz.";
        form.reset();
    }
});
