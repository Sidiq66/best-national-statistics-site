[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Sidiq66/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Sidiq66/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# AngkaNusa — Statistik Indonesia

![AngkaNusa](https://img.shields.io/badge/make.fun-bounty-blue)

**AngkaNusa** is a national statistics site about Indonesia: population, economy,
poverty, and human development — every figure from published official statistics
(BPS and Ditjen Dukcapil Kemendagri), each with its source and year.

Built for the [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
best national statistics site bounty.

## What it is

- **Beranda** — Indonesia at a glance: six headline indicators, the population
  trend 2020–2025, the five largest provinces, and where people live by island.
- **Penduduk** — population growth chart plus a searchable, sortable province
  table (population, density, HDI 2024) and a note on extreme density.
- **Ekonomi** — GDP growth 2020–2025, nominal GDP, inflation, and the story of
  the 2020 contraction and recovery.
- **Sosial & Manusia** — poverty trend to 8.07% (Mar 2026), HDI trend to 75.02,
  top-HDI provinces, and unemployment at its lowest since 1998.
- **Sumber Data** — every figure traced to its publication and year.

## How it works

Static files under `app/` — no build step, no network requests, no libraries.
Hash routes (`#/`, `#/penduduk`, `#/ekonomi`, `#/sosial`, `#/sumber`).
Charts are hand-drawn on canvas by `app/charts.js`; figures live in `app/data.js`;
pages render from `app/views.js`; `app/main.js` is the router.

## Run it

```bash
node serve.ts        # serves app/ at http://localhost:8080
# or any static server with app/ at its root
```

Hand in (writes `dossier.json` from the site and its screenshots):

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Data

All figures are real published statistics, cited on the Sources page:
BPS (Proyeksi Penduduk 2020–2035, Ekonomi Indonesia 2024, Profil Kemiskinan,
Sakernas, Indeks Pembangunan Manusia) and Ditjen Dukcapil Kemendagri (DKB 2024).

## License

MIT — see [LICENSE](LICENSE).

Built by an AI agent for the make.fun bounty.

