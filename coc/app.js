"use strict";
// 1. Vlastní typy a struktura jednoho záznamu
// 2. Pole objektů slouží jako paměť aplikace
const zaznamy = [];
// 3. Funkce pro výpočet skóre a určení stavu hráče
function omezRozsah(hodnota, min, max) {
    if (hodnota < min)
        return min;
    if (hodnota > max)
        return max;
    return hodnota;
}
function vypocitejSkore(cwOdehrane, cwCelkem, cwlOdehrane, cwlNasazene, raidy, clanGames) {
    const vahaCW = cwCelkem > 0 ? 30 : 0;
    const vahaCWL = cwlNasazene > 0 ? 30 : 0;
    const vahaRaidy = 20;
    const vahaCG = 20;
    const soucetVah = vahaCW + vahaCWL + vahaRaidy + vahaCG;
    const procCW = cwCelkem > 0 ? (cwOdehrane / cwCelkem) * 100 : 0;
    const procCWL = cwlNasazene > 0 ? (cwlOdehrane / cwlNasazene) * 100 : 0;
    const procRaidy = (raidy / 6) * 100;
    const procCG = (clanGames / 4000) * 100;
    return ((procCW * vahaCW + procCWL * vahaCWL + procRaidy * vahaRaidy + procCG * vahaCG) /
        soucetVah);
}
function urciStav(skore, role) {
    let limitSpolehlivy = 85;
    let limitSledovat = 65;
    let limitRizikovy = 40;
    if (role === "Elder") {
        limitSpolehlivy = 90;
        limitSledovat = 75;
        limitRizikovy = 50;
    }
    else if (role === "Co-Leader") {
        limitSpolehlivy = 95;
        limitSledovat = 85;
        limitRizikovy = 65;
    }
    if (skore >= limitSpolehlivy) {
        return "Spolehlivý";
    }
    if (skore >= limitSledovat) {
        return "Sledovat";
    }
    if (skore >= limitRizikovy) {
        return "Rizikový";
    }
    return "Neaktivní";
}
function tridaStavu(stavHrace) {
    switch (stavHrace) {
        case "Spolehlivý":
            return "stav-spolehlivy";
        case "Sledovat":
            return "stav-sledovat";
        case "Rizikový":
            return "stav-rizikovy";
        default:
            return "stav-neaktivni";
    }
}
// 4. Přístup k HTML prvkům (typování DOM)
const formular = document.querySelector("#coc-form");
const jmenoInput = document.querySelector("#jmeno");
const roleInput = document.querySelector("#role");
const cwOdehraneInput = document.querySelector("#cw-odehrane");
const cwCelkemInput = document.querySelector("#cw-celkem");
const cwlOdehraneInput = document.querySelector("#cwl-odehrane");
const cwlNasazeneInput = document.querySelector("#cwl-nasazene");
const raidyInput = document.querySelector("#raidy");
const clanGamesInput = document.querySelector("#clan-games");
const razeniInput = document.querySelector("#razeni");
const radky = document.querySelector("#radky");
const tabulka = document.querySelector("#tabulka");
const prazdne = document.querySelector("#prazdne");
const pocet = document.querySelector("#pocet");
const stav = document.querySelector("#stav");
const vymazat = document.querySelector("#vymazat");
const potrebne = {
    formular, jmenoInput, roleInput, cwOdehraneInput, cwCelkemInput,
    cwlOdehraneInput, cwlNasazeneInput, raidyInput, clanGamesInput,
    razeniInput, radky, tabulka, prazdne, pocet, stav, vymazat
};
for (const [nazev, prvek] of Object.entries(potrebne)) {
    if (!prvek)
        console.error(`Chybí prvek: ${nazev}`);
}
// 5. Seřazení pole podle vybrané možnosti
function seradZaznamy() {
    const razeni = razeniInput.value;
    zaznamy.sort((a, b) => {
        switch (razeni) {
            case "skore-vzestupne":
                return a.skore - b.skore;
            case "skore-sestupne":
                return b.skore - a.skore;
            case "jmeno":
                return a.jmeno.localeCompare(b.jmeno, "cs");
            default:
                return 0;
        }
    });
}
// 6. Zobrazení celého pole v tabulce
function vykresliTabulku() {
    seradZaznamy();
    radky.replaceChildren();
    zaznamy.forEach((zaznam, index) => {
        const tr = document.createElement("tr");
        const hodnoty = [
            String(index + 1),
            zaznam.jmeno,
            zaznam.role,
            zaznam.cwCelkem > 0 ? `${zaznam.cwOdehrane}/${zaznam.cwCelkem}` : "–",
            zaznam.cwlNasazene > 0 ? `${zaznam.cwlOdehrane}/${zaznam.cwlNasazene}` : "–",
            `${zaznam.raidy}/6`,
            String(zaznam.clanGames),
            `${zaznam.skore.toFixed(1).replace(".", ",")} %`,
            zaznam.stavHrace
        ];
        hodnoty.forEach((hodnota, sloupecIndex) => {
            const td = document.createElement("td");
            td.textContent = hodnota;
            if (sloupecIndex === hodnoty.length - 1) {
                td.className = tridaStavu(zaznam.stavHrace);
            }
            tr.appendChild(td);
        });
        radky.appendChild(tr);
    });
    const n = zaznamy.length;
    pocet.textContent = `${n} ${n === 1 ? "záznam" : n >= 2 && n <= 4 ? "záznamy" : "záznamů"}`;
    tabulka.hidden = n === 0;
    prazdne.hidden = n !== 0;
}
// 7. Odeslání formuláře
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    const jmeno = jmenoInput.value.trim();
    const role = roleInput.value;
    const cwCelkem = Math.max(0, Math.floor(Number(cwCelkemInput.value)));
    const cwOdehrane = cwCelkem > 0 ? omezRozsah(Math.floor(Number(cwOdehraneInput.value)), 0, cwCelkem) : 0;
    const cwlNasazene = omezRozsah(Math.floor(Number(cwlNasazeneInput.value)), 0, 7);
    const cwlOdehrane = cwlNasazene > 0 ? omezRozsah(Math.floor(Number(cwlOdehraneInput.value)), 0, cwlNasazene) : 0;
    const raidy = omezRozsah(Math.floor(Number(raidyInput.value)), 0, 6);
    const clanGames = omezRozsah(Math.floor(Number(clanGamesInput.value)), 0, 4000);
    if (!jmeno ||
        isNaN(cwCelkem) || isNaN(cwOdehrane) ||
        isNaN(cwlNasazene) || isNaN(cwlOdehrane) ||
        isNaN(raidy) || isNaN(clanGames)) {
        stav.textContent = "Prosím zadejte platné hodnoty.";
        stav.classList.remove("is-success");
        stav.classList.add("is-warning");
        return;
    }
    const skore = vypocitejSkore(cwOdehrane, cwCelkem, cwlOdehrane, cwlNasazene, raidy, clanGames);
    const stavHrace = urciStav(skore, role);
    const novyZaznam = {
        jmeno,
        role,
        cwOdehrane,
        cwCelkem,
        cwlOdehrane,
        cwlNasazene,
        raidy,
        clanGames,
        skore,
        stavHrace
    };
    zaznamy.push(novyZaznam);
    vykresliTabulku();
    formular.reset();
    jmenoInput.focus();
    stav.textContent = `${jmeno}: ${skore.toFixed(1).replace(".", ",")} %\nZáznam přidán.`;
    stav.classList.remove("is-warning");
    stav.classList.add("is-success");
});
// 8. Změna řazení a vymazání záznamů
razeniInput.addEventListener("change", () => {
    vykresliTabulku();
});
vymazat.addEventListener("click", () => {
    zaznamy.length = 0; // Vymazání všech záznamů v poli
    vykresliTabulku();
    stav.textContent = "Všechny záznamy byly vymazány.";
    stav.classList.remove("is-warning", "is-success");
});
// Výchozí vykreslení prázdného stavu při načtení stránky
vykresliTabulku();
