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
