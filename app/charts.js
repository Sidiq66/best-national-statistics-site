// AngkaNusa charts — tiny hand-rolled canvas charts, no libraries.
// Every chart draws from plain arrays: labels, values, and a colour.
// The canvas is scaled for the device pixel ratio so lines stay crisp.

const INK = "#14332e";
const GRID = "#dfe7e2";
const TEAL = "#0e7a5f";
const AMBER = "#e8a13a";
const CORAL = "#d95d39";

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

function drawAxes(ctx, pad, width, height, max, ticks, unit, lo) {
  const base = lo || 0;
  ctx.strokeStyle = GRID;
  ctx.fillStyle = "#5c6f68";
  ctx.font = "11px system-ui, sans-serif";
  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  for (let i = 0; i <= ticks; i++) {
    const v = base + ((max - base) * i) / ticks;
    const y = height - pad.bottom - ((height - pad.top - pad.bottom) * i) / ticks;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(v.toLocaleString("id-ID") + (unit || ""), pad.left - 6, y + 4);
  }
}

// Line chart with dots and value labels. series: [{label, value}]
export function lineChart(canvas, series, opts) {
  const o = opts || {};
  const height = o.height || 240;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { top: 22, right: 12, bottom: 26, left: 52 };
  const max = niceMax(Math.max(...series.map((s) => s.value)) * 1.08);
  // When every value sits far above zero (population, HDI), start the axis just
  // below the smallest value so the trend is visible; the axis labels stay honest.
  // When a value goes below zero (the 2020 contraction), the axis starts below it.
  const minVal = Math.min(...series.map((s) => s.value));
  const lo = minVal < 0
    ? Math.floor(minVal * 1.2)
    : minVal > 0.6 * max
      ? Math.floor((minVal * 0.9) / 10) * 10
      : 0;
  drawAxes(ctx, pad, width, height, max, 4, o.unit, lo);
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const step = series.length > 1 ? innerW / (series.length - 1) : innerW;
  const pts = series.map((s, i) => ({
    x: pad.left + step * i,
    y: height - pad.bottom - (innerH * (s.value - lo)) / (max - lo),
    s,
  }));
  ctx.strokeStyle = o.color || TEAL;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  ctx.font = "bold 11px system-ui, sans-serif";
  ctx.textAlign = "center";
  pts.forEach((p) => {
    ctx.fillStyle = o.color || TEAL;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(p.s.value.toLocaleString("id-ID"), p.x, p.y - 9);
  });
  ctx.fillStyle = "#5c6f68";
  ctx.font = "11px system-ui, sans-serif";
  pts.forEach((p) => ctx.fillText(String(p.s.label), p.x, height - 8));
}

// Horizontal bar chart, best for ranking provinces. rows: [{label, value}]
export function barChart(canvas, rows, opts) {
  const o = opts || {};
  const rowH = o.rowHeight || 30;
  const height = rows.length * rowH + 16;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { left: 128, right: 64, top: 8 };
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.05);
  const barW = width - pad.left - pad.right;
  ctx.font = "12px system-ui, sans-serif";
  rows.forEach((r, i) => {
    const y = pad.top + i * rowH;
    const w = (barW * r.value) / max;
    ctx.fillStyle = INK;
    ctx.textAlign = "right";
    ctx.fillText(r.label, pad.left - 8, y + 15);
    ctx.fillStyle = o.color || TEAL;
    ctx.beginPath();
    ctx.roundRect(pad.left, y + 4, Math.max(w, 2), 16, 4);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.fillText(r.value.toLocaleString("id-ID"), pad.left + w + 8, y + 16);
  });
}

// Donut chart with a centre label. slices: [{label, value, color}]
export function donutChart(canvas, slices, opts) {
  const o = opts || {};
  const size = o.size || 220;
  const { ctx, width, height } = setupCanvas(canvas, size);
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) / 2 - 10;
  const total = slices.reduce((a, s) => a + s.value, 0);
  let a0 = -Math.PI / 2;
  slices.forEach((s) => {
    const a1 = a0 + (Math.PI * 2 * s.value) / total;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fill();
    a0 = a1;
  });
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = "bold 15px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(o.centre || "", cx, cy - 2);
  ctx.fillStyle = "#5c6f68";
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillText(o.centreSub || "", cx, cy + 15);
}

export const PALETTE = [TEAL, "#2a9d8f", AMBER, CORAL, "#7d5ba6", "#4a7fb5", "#8ab17d", "#e76f51"];

