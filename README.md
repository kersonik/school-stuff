# Skola (`skola.kersonik.me`)

Centrální rozcestník a repozitář pro školní webové úkoly a drobné projekty, nasazený jako statický web na `skola.kersonik.me`. Každý úkol je oddělený ve vlastní podsložce.

## Podprojekty

- **[`coc/`](./coc/)** - Kalkulačka vážené spolehlivosti hráčů v Clash of Clans (HTML, CSS, TypeScript).

## Struktura

- **`index.html`** - Úvodní rozcestník s kartami jednotlivých podprojektů.
- **`tsconfig.json`** - Sdílená konfigurace TypeScriptu (`strict: true`, cíl `ES2020`, výstup `.js` přímo vedle zdrojových `.ts` souborů).

## Stack

- HTML5 + CSS3
- TypeScript (`tsc`)
- Nginx (statické soubory z `/var/www/skola`, HTTPS přes Let's Encrypt, CSP `script-src 'self'`)

## Vývoj a kompilace

```bash
cd /var/www/skola
tsc
```

Příkaz přeloží všechny `.ts` soubory v podsložkách do odpovídajících `.js` souborů (např. `coc/app.ts` -> `coc/app.js`).

### Přidání nového úkolu

1. Vytvoř novou podsložku (např. `/var/www/skola/ukol-2/`) s `index.html`, `app.ts` a vlastním `README.md`.
2. Spusť `tsc` v `/var/www/skola/` pro vygenerování `app.js`.
3. Odkomentuj nebo přidej kartu projektu v `/var/www/skola/index.html` a doplň řádek do seznamu výše.
