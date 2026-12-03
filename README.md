# Skola (`skola.kersonik.me`)

Centrální rozcestník a repozitář pro školní webové úkoly a drobné projekty, nasazený jako statický web na `skola.kersonik.me`. Každý úkol je oddělený ve vlastní podsložce.

## Struktura

- **`index.html`** - Úvodní rozcestník s kartami jednotlivých podprojektů (tmavý minimalistický design).
- **`tsconfig.json`** - Sdílená konfigurace TypeScriptu (`strict: true`, cíl `ES2020`, výstup `.js` přímo vedle zdrojových `.ts` souborů v podsložkách).
- **`coc/`** - První podprojekt: kalkulačka spolehlivosti hráčů v Clash of Clans (`index.html`, `app.ts`, zkompilovaný `app.js`).

## Podprojekty

### CoC Kalkulačka (`/coc/`)

Webová aplikace v čistém HTML, CSS a TypeScriptu pro výpočet vážené spolehlivosti hráčů v Clash of Clans a porovnání výsledků v tabulce.

- **Vstupy:** jméno/tag hráče, role v klanu (`Member`, `Elder`, `Co-Leader`), CW útoky (odehrané/celkem), CWL dny (odehrané/nasazené), Raid Weekend útoky (`0–6`) a Clan Games body (`0–4000`).
- **Výpočet a váhy:** CW `30 %`, CWL `30 %`, Raid Weekend `20 %`, Clan Games `20 %` (při `0` celkových CW útocích nebo `0` nasazených CWL dnech se váha přerozdělí mezi aktivní kategorie).
- **Vyhodnocení podle role:** `Spolehlivý` (Member `85 %+`, Elder `90 %+`, Co-Leader `95 %+`), `Sledovat`, `Rizikový`, `Neaktivní`.
- **Tabulka výsledků:** ukládání záznamů v paměti stránky, řazení podle skóre (`↓` / `↑`) nebo jména (`A–Z`) a hromadné vymazání.

## Stack

- HTML5 + CSS3
- TypeScript (`tsc`)
- Nginx (statické soubory z `/var/www/skola`, HTTPS přes Let's Encrypt, CSP `script-src 'self'`)

## Vývoj a kompilace

Po úpravě jakéhokoli `.ts` souboru v podsložkách stačí v kořenu repozitáře spustit překlad:

```bash
cd /var/www/skola
tsc
```

Příkaz přeloží všechny `.ts` soubory podle sdíleného `tsconfig.json` do odpovídajících `.js` souborů (např. `coc/app.ts` -> `coc/app.js`).

### Přidání nového úkolu

1. Vytvoř novou podsložku (např. `/var/www/skola/ukol-2/`) s `index.html` a `app.ts`.
2. Spusť `tsc` v `/var/www/skola/` pro vygenerování `app.js`.
3. Odkomentuj nebo přidej kartu projektu v `/var/www/skola/index.html`.
