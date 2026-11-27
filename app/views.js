// AngkaNusa views — one function per page, each returns HTML and then draws its charts.
// All figures come from data.js; every number on a page names its source and year below it.

import {
  POPULATION_SERIES, POPULATION_2024, ISLAND_SHARE, PROVINCES,
  GDP_SERIES, ECONOMY_2024, POVERTY_SERIES, POVERTY_LINE_SEP_2024,
  UNEMPLOYMENT_SERIES, LABOUR_FEB_2025, HDI_SERIES, HDI_2024,
  HDI_PROVINCES, SOURCES, fmtNum,
} from "./data.js";
import { lineChart, barChart, donutChart, PALETTE } from "./charts.js";

function kpi(label, value, sub, note) {
  return `<article class="kpi"><p class="kpi-label">${label}</p>
    <p class="kpi-value">${value}</p><p class="kpi-sub">${sub}</p>
    <p class="kpi-note">${note}</p></article>`;
}

function sourceLine(text) {
  return `<p class="src">Sumber: ${text}</p>`;
}

function sectionHead(title, blurb) {
  return `<header class="page-head"><h1>${title}</h1><p>${blurb}</p></header>`;
}

// ---- Beranda -------------------------------------------------------------
export function viewHome() {
  const top5 = PROVINCES.slice(0, 5);
  return `
  ${sectionHead("Indonesia dalam angka",
    "Negara kepulauan terbesar di dunia, penduduk terbanyak keempat di dunia — dan semua angkanya bisa kamu telusuri di sini, dari penduduk sampai harga kebutuhan pokok.")}
  <section class="kpi-grid">
    ${kpi("Penduduk (2024)", "281,6 jt", "naik 1,04% dari 2023", "BPS, Proyeksi Penduduk 2024")}
    ${kpi("PDB (2024)", "Rp22.139 T", "tumbuh 5,03%", "BPS, Ekonomi Indonesia 2024")}
    ${kpi("PDB per kapita (2024)", "Rp78,6 jt", "US$4.960", "BPS, 2025")}
    ${kpi("Kemiskinan (Mar 2026)", "8,07%", "22,93 juta jiwa", "BPS, Susenas Mar 2026")}
    ${kpi("Pengangguran (Agu 2026)", "4,75%", "terendah sejak 1998", "BPS, Sakernas Agu 2026")}
    ${kpi("IPM (2024)", "75,02", "kategori tinggi", "BPS, IPM 2024")}
  </section>
  <section class="panel">
    <h2>Penduduk terus tumbuh</h2>
    <p class="panel-sub">Jumlah penduduk pertengahan tahun, 2020–2025 (juta jiwa)</p>
    <canvas id="ch-pop" aria-label="Grafik jumlah penduduk 2020 sampai 2025"></canvas>
    ${sourceLine("BPS — Proyeksi Penduduk Indonesia 2020–2035")}
  </section>
  <section class="duo">
    <div class="panel">
      <h2>Lima provinsi terpadat</h2>
      <p class="panel-sub">Juta jiwa, 2024</p>
      <canvas id="ch-prov" aria-label="Grafik lima provinsi berpenduduk terbanyak"></canvas>
      ${sourceLine("BPS — Jumlah Penduduk menurut Provinsi, 2024")}
    </div>
    <div class="panel">
      <h2>Di mana orang tinggal?</h2>
      <p class="panel-sub">Sebaran penduduk menurut pulau, 2024</p>
      <canvas id="ch-island" aria-label="Diagram sebaran penduduk menurut pulau"></canvas>
      <div class="legend" id="island-legend"></div>
      ${sourceLine("BPS Proyeksi Penduduk; Dukcapil Kemendagri 2024")}
    </div>
  </section>
  <section class="panel insight">
    <h2>Tiga hal yang perlu kamu tahu</h2>
    <ol>
      <li><strong>Lebih dari separuh penduduk tinggal di Jawa</strong> — 55,93% dari 281,6 juta jiwa, di pulau yang luasnya hanya sekitar 7% wilayah Indonesia.</li>
      <li><strong>Kemiskinan di titik terendah sepanjang sejarah pencatatan BPS</strong> — 8,07% pada Maret 2026, turun dari 9,03% pada Maret 2024.</li>
      <li><strong>Ekonomi tumbuh di atas 5% empat tahun beruntun</strong> — 5,31% (2022), 5,05% (2023), 5,03% (2024), 5,11% (2025).</li>
    </ol>
  </section>`;
}

export function drawHome() {
  lineChart(document.getElementById("ch-pop"),
    POPULATION_SERIES.map((p) => ({ label: p.year, value: p.value })), { height: 240 });
  barChart(document.getElementById("ch-prov"),
    PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop })), { rowHeight: 34 });
  const slices = ISLAND_SHARE.slice(0, 5).map((s, i) => ({
    label: s.island, value: s.share, color: PALETTE[i],
  }));
  donutChart(document.getElementById("ch-island"), slices,
    { centre: "Jawa 55,9%", centreSub: "dari penduduk" });
  document.getElementById("island-legend").innerHTML = slices.map((s) =>
    `<span><i style="background:${s.color}"></i>${s.label} ${fmtNum(s.value, 1)}%</span>`).join("");
}

// ---- Penduduk ------------------------------------------------------------
export function viewPopulation() {
  const rows = PROVINCES.map((p) => `
    <tr><td>${p.name}</td><td class="num">${fmtNum(p.pop, 2)}</td>
    <td class="num">${p.density.toLocaleString("id-ID")}</td>
    <td class="num">${fmtNum(p.hdi, 2)}</td></tr>`).join("");
  return `
  ${sectionHead("Penduduk",
    "281,6 juta jiwa pada 2024 — keempat terbanyak di dunia. Cari provinsimu, urutkan tabelnya, dan lihat sebarannya.")}
  <section class="panel">
    <h2>Pertumbuhan penduduk</h2>
    <p class="panel-sub">Juta jiwa, 2020–2025</p>
    <canvas id="ch-pop2" aria-label="Grafik pertumbuhan penduduk"></canvas>
    ${sourceLine("BPS — Proyeksi Penduduk Indonesia 2020–2035")}
  </section>
  <section class="panel">
    <h2>Provinsi, diurutkan sesukamu</h2>
    <p class="panel-sub">Klik judul kolom untuk mengurutkan. Ketik di kotak cari untuk menyaring.</p>
    <div class="toolbar">
      <label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa Barat" aria-label="Cari provinsi"></label>
      <label>Urutkan
        <select id="prov-sort" aria-label="Urutkan provinsi">
          <option value="pop">Penduduk terbanyak</option>
          <option value="density">Kepadatan tertinggi</option>
          <option value="hdi">IPM tertinggi</option>
          <option value="name">Nama A–Z</option>
        </select>
      </label>
    </div>
    <div class="table-wrap"><table id="prov-table">
      <thead><tr><th>Provinsi</th><th class="num">Penduduk (jt)</th>
      <th class="num">Kepadatan (jiwa/km²)</th><th class="num">IPM 2024</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${sourceLine("BPS — Jumlah Penduduk menurut Provinsi 2024; IPM menurut Provinsi 2024")}
  </section>
  <section class="panel">
    <h2>Kepadatan ekstrem</h2>
    <p>DKI Jakarta adalah provinsi terpadat: <strong>16.165 jiwa per km²</strong> — dua belas kali lipat Jawa Barat (1.359) dan hampir 19 kali lipat Jawa Timur (870). Di ujung lain, provinsi di Kalimantan dan Papua mencatat kepadatan di bawah 40 jiwa per km².</p>
    ${sourceLine("BPS — Kepadatan Penduduk menurut Provinsi, 2024")}
  </section>`;
}

export function drawPopulation() {
  lineChart(document.getElementById("ch-pop2"),
    POPULATION_SERIES.map((p) => ({ label: p.year, value: p.value })), { height: 220 });
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const tbody = document.querySelector("#prov-table tbody");
  function render() {
    const q = search.value.trim().toLowerCase();
    let list = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
    const key = sort.value;
    list = list.slice().sort((a, b) =>
      key === "name" ? a.name.localeCompare(b.name, "id") : b[key] - a[key]);
    tbody.innerHTML = list.map((p) => `
      <tr><td>${p.name}</td><td class="num">${fmtNum(p.pop, 2)}</td>
      <td class="num">${p.density.toLocaleString("id-ID")}</td>
      <td class="num">${fmtNum(p.hdi, 2)}</td></tr>`).join("") ||
      `<tr><td colspan="4">Tidak ada provinsi yang cocok dengan “${search.value}”.</td></tr>`;
  }
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
}

// ---- Ekonomi -------------------------------------------------------------
export function viewEconomy() {
  return `
  ${sectionHead("Ekonomi",
    "PDB Rp22.139 triliun pada 2024, tumbuh 5,03% — tahun keempat beruntun di atas 5%.")}
  <section class="kpi-grid">
    ${kpi("PDB 2024", "Rp22.139 T", "harga berlaku", "BPS, 2025")}
    ${kpi("Pertumbuhan 2024", "5,03%", "2023: 5,05%", "BPS, 2025")}
    ${kpi("PDB per kapita", "Rp78,6 jt", "US$4.960", "BPS, 2025")}
    ${kpi("Inflasi 2024", "1,57%", "tahun kalender", "BPS, 2 Jan 2025")}
  </section>
  <section class="panel">
    <h2>Pertumbuhan ekonomi, 2020–2025</h2>
    <p class="panel-sub">Persen per tahun (year-on-year)</p>
    <canvas id="ch-gdp" aria-label="Grafik pertumbuhan ekonomi"></canvas>
    ${sourceLine("BPS — Berita Resmi Statistik, Ekonomi Indonesia 2020–2025")}
  </section>
  <section class="panel">
    <h2>Nilai PDB, 2020–2025</h2>
    <p class="panel-sub">Rp triliun, harga berlaku</p>
    <canvas id="ch-gdp2" aria-label="Grafik nilai PDB"></canvas>
    ${sourceLine("BPS — PDB atas dasar harga berlaku, 2020–2025")}
  </section>
  <section class="panel">
    <h2>Kenapa 2020 anjlok?</h2>
    <p>Kontraksi −2,07% pada 2020 adalah dampak pandemi COVID-19 — satu-satunya kontraksi tahunan sejak krisis 1998. Pemulihan datang cepat: 3,70% pada 2021, lalu 5,31% pada 2022 saat harga komoditas melonjak.</p>
    ${sourceLine("BPS — Pertumbuhan Ekonomi Indonesia 2020–2022")}
  </section>`;
}

export function drawEconomy() {
  lineChart(document.getElementById("ch-gdp"),
    GDP_SERIES.map((g) => ({ label: g.year, value: g.growth })),
    { height: 230, color: "#e8a13a", unit: "%" });
  barChart(document.getElementById("ch-gdp2"),
    GDP_SERIES.map((g) => ({ label: String(g.year), value: g.nominal })),
    { rowHeight: 34, color: "#2a9d8f" });
}

// ---- Sosial & manusia ----------------------------------------------------
export function viewSocial() {
  const hdiRows = HDI_PROVINCES.map((p) => `
    <tr><td>${p.name}</td><td class="num">${fmtNum(p.hdi, 2)}</td></tr>`).join("");
  return `
  ${sectionHead("Sosial & manusia",
    "Kemiskinan turun ke 8,07%, IPM naik ke 75,02, dan bayi yang lahir pada 2024 diperkirakan hidup 74,15 tahun.")}
  <section class="kpi-grid">
    ${kpi("Kemiskinan (Mar 2026)", "8,07%", "22,93 juta jiwa", "BPS, Susenas Mar 2026")}
    ${kpi("Garis kemiskinan (Sep 2024)", "Rp595.242", "per kapita/bulan", "BPS, 2024")}
    ${kpi("IPM (2024)", "75,02", "kategori tinggi", "BPS, IPM 2024")}
    ${kpi("Harapan hidup (2024)", "74,15 th", "naik 0,22 th dari 2023", "BPS, IPM 2024")}
  </section>
  <section class="duo">
    <div class="panel">
      <h2>Kemiskinan terus turun</h2>
      <p class="panel-sub">Persen penduduk miskin, Mar 2024 – Mar 2026</p>
      <canvas id="ch-pov" aria-label="Grafik tingkat kemiskinan"></canvas>
      ${sourceLine("BPS — Profil Kemiskinan, Susenas Maret & September")}
    </div>
    <div class="panel">
      <h2>IPM naik setiap tahun</h2>
      <p class="panel-sub">Indeks Pembangunan Manusia, 2021–2026</p>
      <canvas id="ch-hdi" aria-label="Grafik IPM"></canvas>
      ${sourceLine("BPS — Indeks Pembangunan Manusia 2021–2026")}
    </div>
  </section>
  <section class="panel">
    <h2>Provinsi dengan IPM tertinggi, 2024</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Provinsi</th><th class="num">IPM</th></tr></thead>
      <tbody>${hdiRows}</tbody>
    </table></div>
    ${sourceLine("BPS — IPM menurut Provinsi 2024")}
    <p>DKI Jakarta (84,15) memimpin dengan jarak lebar — satu-satunya provinsi di kategori “sangat tinggi” bersama DI Yogyakarta (81,62). Komponen IPM: harapan hidup 74,15 tahun, harapan lama sekolah 13,21 tahun, rata-rata lama sekolah 8,85 tahun, dan pengeluaran riil per kapita Rp12.341.000 per tahun.</p>
  </section>
  <section class="panel">
    <h2>Pengangguran di titik terendah</h2>
    <p>Tingkat pengangguran terbuka 4,75% pada Agustus 2026 — terendah sejak krisis moneter 1998. Angkatan kerja Februari 2025 tercatat ${fmtNum(LABOUR_FEB_2025.labourForce, 2)} juta orang.</p>
    ${sourceLine("BPS — Sakernas Februari 2025 & Agustus 2026")}
  </section>`;
}

export function drawSocial() {
  lineChart(document.getElementById("ch-pov"),
    POVERTY_SERIES.map((p) => ({ label: p.year, value: p.value })),
    { height: 230, color: "#d95d39", unit: "%" });
  lineChart(document.getElementById("ch-hdi"),
    HDI_SERIES.map((h) => ({ label: h.year, value: h.value })), { height: 230 });
}

// ---- Sumber data ---------------------------------------------------------
export function viewSources() {
  const rows = SOURCES.map((s) => `
    <tr><td>${s.figure}</td><td>${s.source}</td><td>${s.year}</td></tr>`).join("");
  return `
  ${sectionHead("Sumber data",
    "Setiap angka di situs ini berasal dari publikasi resmi. Tidak ada angka karangan.")}
  <section class="panel">
    <div class="table-wrap"><table>
      <thead><tr><th>Angka</th><th>Sumber</th><th>Tahun</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p>Semua angka dikutip dari Badan Pusat Statistik (BPS) dan Ditjen Dukcapil Kemendagri. Angka 2025–2026 adalah rilis resmi terbaru yang tersedia saat situs ini dibuat (27 November 2026). Angka dapat direvisi BPS pada rilis berikutnya — halaman ini mencatat tahun rilisnya, bukan tahun berlakunya saja.</p>
  </section>`;
}

export function drawSources() {}

// Route table: hash -> [render html, draw charts]
export const ROUTES = {
  "/": [viewHome, drawHome],
  "/penduduk": [viewPopulation, drawPopulation],
  "/ekonomi": [viewEconomy, drawEconomy],
  "/sosial": [viewSocial, drawSocial],
  "/sumber": [viewSources, drawSources],
};
