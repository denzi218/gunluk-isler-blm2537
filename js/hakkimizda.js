// Nasıl çalışır bölümünü göster / gizle
const devamDugmesi = document.querySelector("#devamDugmesi");
const devami = document.querySelector("#devami");

devamDugmesi.addEventListener("click", function () {
    devami.classList.toggle("gizli");

    if (devami.classList.contains("gizli")) {
        devamDugmesi.textContent = "Devamını göster";
    } else {
        devamDugmesi.textContent = "Gizle";
    }
});
