// Grafik SVG buatan sendiri: donat kategori, batang anggaran, dan tren bulanan.
// Tidak ada pustaka eksternal; semua titik dihitung dari angka di data.js.

import { CATEGORIES } from './data.js';

export function donutChart(rows, size = 220) {
  // rows: [{ label, value, color }]
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, stroke = 30;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  const slices = rows.map((row) => {
    const frac = row.value / total;
    const dash = frac * circumference;
    const svg = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' +
      row.color + '" stroke-width="' + stroke + '" stroke-dasharray="' + dash.toFixed(1) + ' ' +
      (circumference - dash).toFixed(1) + '" stroke-dashoffset="' + (-offset).toFixed(1) + '" />';
    offset += dash;
    return svg;
  }).join('');
  const hole = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - stroke / 2 - 2) +
    '" fill="#fff" />';
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size +
    '" role="img" aria-label="Grafik donat belanja per kategori" style="max-width:100%;height:auto">' +
    '<g transform="rotate(-90 ' + cx + ' ' + cy + ')">' + slices + '</g>' + hole + '</svg>';
}

export function trendChart(months, width = 640, height = 260) {
  // months: [{ month, income, spend }]
  const padL = 46, padR = 12, padT = 14, padB = 30;
  const innerW = width - padL - padR, innerH = height - padT - padB;
  const max = Math.max(...months.flatMap((m) => [m.income, m.spend])) * 1.08;
  const x = (i) => padL + (i / (months.length - 1)) * innerW;
  const y = (v) => padT + innerH - (v / max) * innerH;
  const line = (key) => months.map((m, i) => (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ' ' + y(m[key]).toFixed(1)).join(' ');
  const dots = (key, color) => months.map((m, i) =>
    '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(m[key]).toFixed(1) + '" r="4.5" fill="' + color + '" />').join('');
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padT + innerH * (1 - f);
    return '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) +
      '" y2="' + gy.toFixed(1) + '" stroke="#e3ebe7" /><text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) +
      '" text-anchor="end" font-size="11" fill="#5b6b68">' + Math.round(max * f / 1000000) + ' jt</text>';
  }).join('');
  const labels = months.map((m, i) =>
    '<text x="' + x(i).toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-size="12" fill="#5b6b68">' + m.month + '</text>').join('');
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" ' +
    'aria-label="Grafik tren pemasukan dan belanja enam bulan terakhir" style="display:block">' +
    grid +
    '<path d="' + line('income') + '" fill="none" stroke="#0f766e" stroke-width="3" stroke-linejoin="round" />' +
    '<path d="' + line('spend') + '" fill="none" stroke="#b45309" stroke-width="3" stroke-linejoin="round" />' +
    dots('income', '#0f766e') + dots('spend', '#b45309') +
    labels + '</svg>';
}

export function categoryLegend(rows) {
  return '<div class="legend">' + rows.map((r) =>
    '<span><i style="background:' + r.color + '"></i>' + r.label + ' — ' + r.pct + '%</span>').join('') + '</div>';
}

export function categoryRows() {
  // Kembali: kategori belanja bulan ini, terurut dari yang terbesar.
  return Object.keys(CATEGORIES)
    .map((key) => ({ key, ...CATEGORIES[key], value: 0 }))
    .filter((c) => c.key !== 'income');
}
