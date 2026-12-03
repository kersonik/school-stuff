# CoC Kalkulačka (`/coc/`)

Webová aplikace v čistém HTML, CSS a TypeScriptu pro výpočet vážené spolehlivosti hráčů v Clash of Clans a porovnání výsledků v tabulce.

## Vstupy

- **Jméno / tag hráče** (`#jmeno`)
- **Role v klanu** (`#role`): `Member`, `Elder`, `Co-Leader`
- **Clan Wars (CW):** odehrané a celkové útoky (`#cw-odehrane`, `#cw-celkem`)
- **Clan War Leagues (CWL):** odehrané a nasazené dny, max `7` (`#cwl-odehrane`, `#cwl-nasazene`)
- **Raid Weekend:** počet útoků `0–6` (`#raidy`)
- **Clan Games:** body `0–4000` (`#clan-games`)

## Výpočet a vyhodnocení

- **Základní váhy kategorií:** CW `30 %`, CWL `30 %`, Raid Weekend `20 %`, Clan Games `20 %`.
- Pokud je u CW celkový počet `0` nebo u CWL nasazený počet `0`, váha dané kategorie se přerozdělí mezi aktivní kategorie.
- **Limity hodnocení podle role:**
  - `Member`: `Spolehlivý` od `85 %`, `Sledovat` od `65 %`, `Rizikový` od `40 %`, jinak `Neaktivní`
  - `Elder`: `Spolehlivý` od `90 %`, `Sledovat` od `75 %`, `Rizikový` od `50 %`, jinak `Neaktivní`
  - `Co-Leader`: `Spolehlivý` od `95 %`, `Sledovat` od `85 %`, `Rizikový` od `65 %`, jinak `Neaktivní`

## Funkce rozhraní

- Ukládání výsledků do pole v paměti stránky a zobrazení v tabulce.
- Řazení tabulky podle skóre (`↓` / `↑`) nebo jména (`A–Z`).
- Hromadné vymazání všech záznamů tlačítkem `Vymazat vše`.
- Stavový banner pod formulářem se souhrnem přidaného záznamu.

## Soubory

- `index.html` - Struktura stránky a inline CSS styly (bez externích CDN kvůli `script-src 'self'`).
- `app.ts` - Zdrojový kód v TypeScriptu.
- `app.js` - Zkompilovaný JavaScript generovaný přes `tsc` ze sdíleného `../tsconfig.json`.
