import { megjelenit } from "./kartya.js";

export function rendezok(lista){
    const nevnoelem = document.getElementById("nev_no");
    const nevcsokkelem = document.getElementById("nev_csok");
    const kornovelem = document.getElementById("kor_no");
    const korcsokkelem = document.getElementById("kor_csok");

    function frissit(){
        const articleelem = document.querySelector(".cardholder");
        articleelem.innerHTML = "";
        lista.forEach(allat => megjelenit(allat, articleelem));
    }

    kornovelem.addEventListener("click", function(){
        lista.sort((a,b) => a.atlag_eletkor - b.atlag_eletkor);
        frissit();
    });

    korcsokkelem.addEventListener("click", function(){
        lista.sort((a,b) => b.atlag_eletkor - a.atlag_eletkor);
        frissit();
    });

    nevnoelem.addEventListener("click", function(){
        lista.sort((a,b) => a.fajnev.localeCompare(b.fajnev));
        frissit();
    });

    nevcsokkelem.addEventListener("click", function(){
        lista.sort((a,b) => b.fajnev.localeCompare(a.fajnev));
        frissit();
    });
}