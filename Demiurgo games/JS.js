const fundo = document.getElementById("fundo");
const aviso = document.getElementById("aviso");

window.addEventListener("scroll", function(){
    if (window.scrollY > 300) {
        fundo.style.backgroundImage = "url(img/anime2.jpg)";
        aviso.classList.add("escondido");
    } else {
        fundo.style.backgroundImage = "url(img/anime.jpg)";
        aviso.classList.remove("escondido");
    }
});
