/*
<div class="cardholder">
            <div class="card">
                <div class="card-body">
                    <img src="letöltés (1).jpg" alt="place" class="kep">
                    <h4>nev</h4>
                    <p>faj</p>
                    <p>eletkor</p>
                    <p>erdekesseg</p>
                </div>
            </div>
            kiír eljarast az article elemben
*/
export function megjelenit(adat, articleelem){
    let kod = `
        <div class="card">
            <div class="card-body">
                <img src="${adat.kep}" alt="${adat.fajnev}" class="kep">
                <h4>${adat.fajnev}</h4>
                <p>${adat.tipus}</p>
                <p>Átlag életkor: ${adat.atlag_eletkor}</p>
                <p>${adat.ardekesseg}</p>
            </div>
        </div>
    `;
    articleelem.innerHTML += kod;
}

export function allatmegjelenit(lista){
    const articleelem = document.querySelector(".cardholder");
    articleelem.innerHTML = "";

    lista.forEach(allat => {
        megjelenit(allat, articleelem);
    });
}
