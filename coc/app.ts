// 1. Vlastní typy a struktura jednoho záznamu

type Role = "Member" | "Elder" | "Co-Leader";

type StavHrace = "Spolehlivý" | "Sledovat" | "Rizikový" | "Neaktivní";

type Razeni = "skore-sestupne" | "skore-vzestupne" | "jmeno";

interface ZaznamHrace {
	jmeno: string;
	role: Role;
	cwOdehrane: number;
	cwCelkem: number;
	cwlOdehrane: number;
	cwlNasazene: number;
	raidy: number;
	clanGames: number;
	skore: number;
	stavHrace: StavHrace;
}

// 2. Pole objektů slouží jako paměť aplikace
const zaznamy: ZaznamHrace[] = [];

// 3. Funkce pro výpočet skóre a určení stavu hráče
function omezRozsah(hodnota: number, min: number, max: number): number {
	if (hodnota < min) return min;
	if (hodnota > max) return max;
	return hodnota;
}

function vypocitejSkore(
	cwOdehrane: number,
	cwCelkem: number,
	cwlOdehrane: number,
	cwlNasazene: number,
	raidy: number,
	clanGames: number
): number {
	const vahaCW = cwCelkem > 0 ? 30 : 0;
	const vahaCWL = cwlNasazene > 0 ? 30 : 0;
	const vahaRaidy = 20;
	const vahaCG = 20;

	const soucetVah = vahaCW + vahaCWL + vahaRaidy + vahaCG;

	const procCW = cwCelkem > 0 ? (cwOdehrane / cwCelkem) * 100 : 0;
	const procCWL = cwlNasazene > 0 ? (cwlOdehrane / cwlNasazene) * 100 : 0;
	const procRaidy = (raidy / 6) * 100;
	const procCG = (clanGames / 4000) * 100;

	return (
		(procCW * vahaCW + procCWL * vahaCWL + procRaidy * vahaRaidy + procCG * vahaCG) /
		soucetVah
	);
}

function urciStav(skore: number, role: Role): StavHrace {
	let limitSpolehlivy = 85;
	let limitSledovat = 65;
	let limitRizikovy = 40;

	if (role === "Elder") {
		limitSpolehlivy = 90;
		limitSledovat = 75;
		limitRizikovy = 50;
	} else if (role === "Co-Leader") {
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

function tridaStavu(stavHrace: StavHrace): string {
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
const formular = document.querySelector("#coc-form") as HTMLFormElement;
const jmenoInput = document.querySelector("#jmeno") as HTMLInputElement;
const roleInput = document.querySelector("#role") as HTMLSelectElement;
const cwOdehraneInput = document.querySelector("#cw-odehrane") as HTMLInputElement;
const cwCelkemInput = document.querySelector("#cw-celkem") as HTMLInputElement;
const cwlOdehraneInput = document.querySelector("#cwl-odehrane") as HTMLInputElement;
const cwlNasazeneInput = document.querySelector("#cwl-nasazene") as HTMLInputElement;
const raidyInput = document.querySelector("#raidy") as HTMLInputElement;
const clanGamesInput = document.querySelector("#clan-games") as HTMLInputElement;
const razeniInput = document.querySelector("#razeni") as HTMLSelectElement;
const radky = document.querySelector("#radky") as HTMLTableSectionElement;
const tabulka = document.querySelector("#tabulka") as HTMLTableElement;
const prazdne = document.querySelector("#prazdne") as HTMLParagraphElement;
const pocet = document.querySelector("#pocet") as HTMLParagraphElement;
const stav = document.querySelector("#stav") as HTMLParagraphElement;
const vymazat = document.querySelector("#vymazat") as HTMLButtonElement;

const potrebne = {
	formular, jmenoInput, roleInput, cwOdehraneInput, cwCelkemInput,
	cwlOdehraneInput, cwlNasazeneInput, raidyInput, clanGamesInput,
	razeniInput, radky, tabulka, prazdne, pocet, stav, vymazat
};
for (const [nazev, prvek] of Object.entries(potrebne)) {
	if (!prvek) console.error(`Chybí prvek: ${nazev}`);
}

// 5. Seřazení pole podle vybrané možnosti
function seradZaznamy(): void {
	const razeni = razeniInput.value as Razeni;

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
function vykresliTabulku(): void {
	seradZaznamy();
	radky.replaceChildren();

	zaznamy.forEach((zaznam: ZaznamHrace, index: number) => {
		const tr = document.createElement("tr");
		const hodnoty: string[] = [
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

		hodnoty.forEach((hodnota: string, sloupecIndex: number) => {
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
formular.addEventListener("submit", (udalost: SubmitEvent): void => {
	udalost.preventDefault();

	const jmeno = jmenoInput.value.trim();
	const role = roleInput.value as Role;
	const cwCelkem = Math.max(0, Math.floor(Number(cwCelkemInput.value)));
	const cwOdehrane = cwCelkem > 0 ? omezRozsah(Math.floor(Number(cwOdehraneInput.value)), 0, cwCelkem) : 0;
	const cwlNasazene = omezRozsah(Math.floor(Number(cwlNasazeneInput.value)), 0, 7);
	const cwlOdehrane = cwlNasazene > 0 ? omezRozsah(Math.floor(Number(cwlOdehraneInput.value)), 0, cwlNasazene) : 0;
	const raidy = omezRozsah(Math.floor(Number(raidyInput.value)), 0, 6);
	const clanGames = omezRozsah(Math.floor(Number(clanGamesInput.value)), 0, 4000);

	if (
		!jmeno ||
		isNaN(cwCelkem) || isNaN(cwOdehrane) ||
		isNaN(cwlNasazene) || isNaN(cwlOdehrane) ||
		isNaN(raidy) || isNaN(clanGames)
	) {
		stav.textContent = "Prosím zadejte platné hodnoty.";
		stav.classList.remove("is-success");
		stav.classList.add("is-warning");
		return;
	}

	const skore = vypocitejSkore(cwOdehrane, cwCelkem, cwlOdehrane, cwlNasazene, raidy, clanGames);
	const stavHrace = urciStav(skore, role);

	const novyZaznam: ZaznamHrace = {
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
razeniInput.addEventListener("change", (): void => {
	vykresliTabulku();
});

vymazat.addEventListener("click", (): void => {
	zaznamy.length = 0; // Vymazání všech záznamů v poli
	vykresliTabulku();
	stav.textContent = "Všechny záznamy byly vymazány.";
	stav.classList.remove("is-warning", "is-success");
});

// Výchozí vykreslení prázdného stavu při načtení stránky
vykresliTabulku();
