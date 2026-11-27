// AngkaNusa — data figures for Indonesia, all from published official statistics.
// Every figure below carries its source and year; the Sources page lists them in full.
// Units: population in millions of people unless stated otherwise.

export const META = {
  country: "Indonesia",
  siteName: "AngkaNusa",
  tagline: "Statistik Indonesia, dibaca tanpa ribet",
  updated: "27 November 2026",
  currency: "Rupiah (Rp)",
};

// Population, mid-year (BPS, Proyeksi Penduduk Indonesia 2020-2035)
export const POPULATION_SERIES = [
  { year: 2020, value: 270.20 },
  { year: 2021, value: 273.52 },
  { year: 2022, value: 275.77 },
  { year: 2023, value: 278.69 },
  { year: 2024, value: 281.60 },
  { year: 2025, value: 284.44 },
];

export const POPULATION_2024 = {
  total: 281.60,
  totalExact: "281.603.800",
  growth: 1.04,
  rankWorld: 4,
  javaShare: 55.93,
};

// Population by island, 2024 (BPS Proyeksi Penduduk 2020-2035; Dukcapil 2024)
export const ISLAND_SHARE = [
  { island: "Jawa", share: 55.93, people: 157.39 },
  { island: "Sumatera", share: 21.81, people: 61.58 },
  { island: "Kalimantan", share: 5.79, people: 16.15 },
  { island: "Sulawesi", share: 4.37, people: 12.19 },
  { island: "Papua", share: 1.49, people: 4.15 },
  { island: "Bali & Nusa Tenggara", share: 5.61, people: 15.81 },
  { island: "Maluku", share: 1.23, people: 3.47 },
];

// Ten largest provinces, 2024 (BPS). Density in people per km2.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 50.35, density: 1359, hdi: 74.92 },
  { name: "Jawa Timur", pop: 41.81, density: 870, hdi: 75.35 },
  { name: "Jawa Tengah", pop: 37.89, density: 1104, hdi: 73.87 },
  { name: "Sumatera Utara", pop: 15.59, density: 213, hdi: 75.34 },
  { name: "Banten", pop: 12.43, density: 1329, hdi: 75.71 },
  { name: "DKI Jakarta", pop: 10.68, density: 16165, hdi: 84.15 },
  { name: "Sulawesi Selatan", pop: 9.46, density: 201, hdi: 74.68 },
  { name: "Lampung", pop: 9.42, density: 269, hdi: 72.83 },
  { name: "Sumatera Selatan", pop: 8.84, density: 96, hdi: 73.51 },
  { name: "Riau", pop: 6.73, density: 77, hdi: 74.45 },
  { name: "Sumatera Barat", pop: 5.79, density: 137, hdi: 75.35 },
  { name: "Kalimantan Barat", pop: 5.60, density: 38, hdi: 70.71 },
];

// Economy (BPS, Berita Resmi Statistik; PDB atas dasar harga berlaku)
export const GDP_SERIES = [
  { year: 2020, nominal: 15443.4, growth: -2.07 },
  { year: 2021, nominal: 16976.7, growth: 3.70 },
  { year: 2022, nominal: 19588.4, growth: 5.31 },
  { year: 2023, nominal: 20892.4, growth: 5.05 },
  { year: 2024, nominal: 22139.0, growth: 5.03 },
  { year: 2025, nominal: 23821.1, growth: 5.11 },
];

export const ECONOMY_2024 = {
  gdpNominal: "Rp22.139,0 triliun",
  gdpPerCapita: "Rp78,6 juta",
  gdpPerCapitaUsd: "US$4.960,3",
  growth: 5.03,
  inflation: 1.57,
  inflationNote: "inflasi tahun kalender 2024 (BPS, 2 Januari 2025)",
};

// Poverty rate, percent of population (BPS, Susenas)
export const POVERTY_SERIES = [
  { year: "Mar 2024", value: 9.03, people: 25.22 },
  { year: "Sep 2024", value: 8.57, people: 24.06 },
  { year: "Mar 2025", value: 8.47, people: 23.85 },
  { year: "Sep 2025", value: 8.25, people: 23.26 },
  { year: "Mar 2026", value: 8.07, people: 22.93 },
];

export const POVERTY_LINE_SEP_2024 = "Rp595.242 per kapita per bulan";

// Open unemployment rate, percent (BPS, Sakernas)
export const UNEMPLOYMENT_SERIES = [
  { year: "Feb 2024", value: 4.82 },
  { year: "Feb 2025", value: 4.76 },
  { year: "Agu 2026", value: 4.75 },
];

export const LABOUR_FEB_2025 = {
  labourForce: 153.05,
  note: "angkatan kerja Februari 2025 (BPS)",
};

// Human Development Index (BPS, Indeks Pembangunan Manusia)
export const HDI_SERIES = [
  { year: 2021, value: 72.29 },
  { year: 2022, value: 72.91 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.90 },
  { year: 2026, value: 76.59 },
];

export const HDI_2024 = {
  value: 75.02,
  category: "Tinggi (70–80)",
  lifeExpectancy: 74.15,
  expectedSchooling: 13.21,
  meanSchooling: 8.85,
  realExpenditure: "Rp12.341.000 per kapita per tahun",
};

// Provinces with the highest HDI, 2024 (BPS)
export const HDI_PROVINCES = [
  { name: "DKI Jakarta", hdi: 84.15 },
  { name: "DI Yogyakarta", hdi: 81.62 },
  { name: "Kalimantan Timur", hdi: 78.62 },
  { name: "Kepulauan Riau", hdi: 78.09 },
  { name: "Bali", hdi: 77.63 },
  { name: "Jawa Timur", hdi: 75.35 },
  { name: "Sumatera Utara", hdi: 75.34 },
  { name: "Banten", hdi: 75.71 },
];

// Full source list shown on the Sources page
export const SOURCES = [
  { figure: "Jumlah penduduk 2020–2025", source: "BPS — Proyeksi Penduduk Indonesia 2020–2035", year: "2024" },
  { figure: "Penduduk menurut provinsi & kepadatan", source: "BPS — Jumlah Penduduk menurut Provinsi, 2024", year: "2024" },
  { figure: "Sebaran penduduk menurut pulau", source: "BPS Proyeksi Penduduk; Ditjen Dukcapil Kemendagri, DKB Semester I 2024", year: "2024" },
  { figure: "PDB nominal & pertumbuhan ekonomi", source: "BPS — Berita Resmi Statistik, Ekonomi Indonesia 2024", year: "2025" },
  { figure: "PDB per kapita", source: "BPS — PDB per kapita 2024", year: "2025" },
  { figure: "Inflasi 2024", source: "BPS — Rilis Inflasi, 2 Januari 2025", year: "2025" },
  { figure: "Tingkat kemiskinan", source: "BPS — Profil Kemiskinan, Susenas Maret & September", year: "2024–2026" },
  { figure: "Garis kemiskinan", source: "BPS — Profil Kemiskinan September 2024", year: "2024" },
  { figure: "Tingkat pengangguran terbuka", source: "BPS — Sakernas Februari 2025 & Agustus 2026", year: "2025–2026" },
  { figure: "IPM & komponennya", source: "BPS — Indeks Pembangunan Manusia 2024 (rilis 15 Nov 2024) & 2025", year: "2024–2025" },
  { figure: "IPM menurut provinsi", source: "BPS — IPM menurut Provinsi 2024", year: "2024" },
];

export function fmtNum(n, digits = 2) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
