// Tampilan tiap halaman: Beranda, Transaksi, Anggaran, Target Tabungan, Laporan.
// Setiap tampilan mengembalikan HTML dan memasang pendengar kejadiannya sendiri.

import {
  CATEGORIES, INCOME, MONTH_LABEL, TREND, state,
  totalIncome, totalSpent, spentByCategory,
  formatRupiah, formatShort, formatDate, pct,
} from './data.js';
import { donutChart, trendChart, categoryLegend } from './charts.js';

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function barClass(used, limit) {
  if (used > limit) return 'over';
  if (used / limit >= 0.8) return 'warn';
  return '';
}

function categoryOptions(selected) {
  return Object.entries(CATEGORIES).map(([key, c]) =>
    '<option value="' + key + '"' + (key === selected ? ' selected' : '') + '>' + c.label + '</option>').join('');
}

export function renderDashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - spent;
  const daysLeft = 5; // 25 November -> akhir bulan
  const rows = state.budgets
    .map((b) => ({ ...b, spent: spentByCategory(b.category), ...CATEGORIES[b.category] }))
    .sort((a, b) => b.spent - a.spent);
  const top = rows.slice(0, 5);
  const recent = [...state.transactions].slice(0, 6);
  const donutRows = rows.filter((r) => r.spent > 0).map((r) => ({
    label: r.label, value: r.spent, color: r.color, pct: pct(r.spent, spent),
  }));
  const over = rows.filter((r) => r.spent > r.limit);

  return '' +
  '<h1>Beranda Anggaran — ' + MONTH_LABEL + '</h1>' +
  '<p class="lede">Keluarga Prasetyo, empat orang di Jakarta. Pemasukan bulan ini ' +
    formatRupiah(income) + ', sudah dibelanjakan ' + formatRupiah(spent) + ' — ' +
    'sisa ' + formatRupiah(left) + ' untuk ' + daysLeft + ' hari ke depan.</p>' +
  (over.length
    ? '<div class="notice over"><strong>Perhatian:</strong> ' + over.map((o) => o.label).join(', ') +
      ' sudah melewati anggaran bulan ini. Lihat halaman <a href="#/budgets">Anggaran</a> untuk menyesuaikannya.</div>'
    : '<div class="notice"><strong>Kabar baik:</strong> semua kategori masih dalam anggaran bulan ini.</div>') +
  '<div class="grid cols-3">' +
    '<section class="card"><div class="stat-label">Pemasukan bulan ini</div><div class="big">' + formatRupiah(income) + '</div>' +
      '<p class="muted">' + INCOME.length + ' sumber: gaji Budi, gaji Sari, freelance, dan bunga.</p></section>' +
    '<section class="card"><div class="stat-label">Total belanja</div><div class="big">' + formatRupiah(spent) + '</div>' +
      '<p class="muted">' + pct(spent, income) + '% dari pemasukan &middot; ' +
      state.transactions.filter((t) => !t.income).length + ' transaksi tercatat.</p></section>' +
    '<section class="card"><div class="stat-label">Sisa untuk ditabung</div><div class="big">' + formatRupiah(left) + '</div>' +
      '<p class="muted">Target tabungan bulan ini ' + formatRupiah(3000000) + ' — ' +
      (left >= 3000000 ? '<span class="up">tercapai</span>' : '<span class="down">belum tercapai</span>') + '.</p></section>' +
  '</div>' +
  '<div class="grid cols-2" style="margin-top:16px">' +
    '<section class="card"><h2>Belanja per kategori</h2>' + donutChart(donutRows) + categoryLegend(donutRows) + '</section>' +
    '<section class="card"><h2>Kategori terbesar bulan ini</h2>' +
      top.map((r) =>
        '<div class="cat-row"><span><strong>' + r.label + '</strong><br><span class="muted">' +
        formatRupiah(r.spent) + ' dari ' + formatRupiah(r.limit) + '</span></span>' +
        '<span class="' + (r.spent > r.limit ? 'down' : 'up') + '">' + pct(r.spent, r.limit) + '%</span>' +
        '<div class="bar-track"><div class="bar-fill ' + barClass(r.spent, r.limit) + '" style="width:' +
        Math.min(100, pct(r.spent, r.limit)) + '%"></div></div></div>').join('') +
      '<p style="margin:12px 0 0"><a href="#/budgets">Lihat semua anggaran &rarr;</a></p></section>' +
  '</div>' +
  '<section class="card" style="margin-top:16px"><h2>Transaksi terbaru</h2>' +
    recent.map(txRow).join('') +
    '<p style="margin:12px 0 0"><a href="#/transactions">Lihat semua transaksi &rarr;</a></p></section>';
}

export function txRow(t) {
  const cat = CATEGORIES[t.category] || CATEGORIES.other;
  return '<div class="tx-row"><span class="tx-icon" aria-hidden="true">' + cat.icon + '</span>' +
    '<span><span class="tx-name">' + escapeHtml(t.name) + '</span><br><span class="tx-meta">' +
    formatDate(t.date) + ' &middot; ' + cat.label + '</span></span>' +
    '<span class="tx-amount ' + (t.income ? 'in' : 'out') + '">' + (t.income ? '+' : '−') + formatRupiah(t.amount) + '</span>' +
    '<span class="tx-actions">' + (t.income ? '' :
      '<button class="icon-btn" data-delete="' + t.id + '" aria-label="Hapus ' + escapeHtml(t.name) + '">Hapus</button>') +
    '</span></div>';
}

export function renderTransactions(filter) {
  const list = state.transactions.filter((t) => {
    if (filter.category !== 'all' && t.category !== filter.category) return false;
    if (filter.type === 'in' && !t.income) return false;
    if (filter.type === 'out' && t.income) return false;
    if (filter.q && !t.name.toLowerCase().includes(filter.q.toLowerCase())) return false;
    return true;
  });
  const shownSpent = list.filter((t) => !t.income).reduce((s, t) => s + t.amount, 0);

  return '' +
  '<h1>Transaksi</h1>' +
  '<p class="lede">Semua pemasukan dan pengeluaran ' + MONTH_LABEL + '. Tambah transaksi baru di bawah — ' +
    'total di Beranda, Anggaran, dan Laporan langsung ikut berubah.</p>' +
  '<div class="grid cols-2">' +
  '<section class="card"><h2>Tambah transaksi</h2>' +
    '<form id="addForm">' +
      '<div class="form-grid">' +
        '<div class="field"><label for="fName">Nama transaksi</label><input id="fName" name="name" required maxlength="80" placeholder="cth. Belanja sayur di pasar"></div>' +
        '<div class="field"><label for="fAmount">Jumlah (Rp)</label><input id="fAmount" name="amount" type="number" min="1000" step="500" required placeholder="cth. 125000"></div>' +
        '<div class="field"><label for="fDate">Tanggal</label><input id="fDate" name="date" type="date" value="2026-11-26" required></div>' +
        '<div class="field"><label for="fCategory">Kategori</label><select id="fCategory" name="category">' + categoryOptions('groceries') + '</select></div>' +
      '</div>' +
      '<div class="field"><label for="fKind">Jenis</label><select id="fKind" name="kind"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></div>' +
      '<button class="btn" type="submit">Simpan transaksi</button> <span class="muted" id="addMsg"></span>' +
    '</form></section>' +
  '<section class="card"><h2>Ringkasan filter</h2>' +
    '<p><span class="stat-label">Transaksi ditampilkan</span><br><span class="big">' + list.length + '</span></p>' +
    '<p><span class="stat-label">Total pengeluaran yang tampil</span><br><span class="big">' + formatRupiah(shownSpent) + '</span></p>' +
    '<p class="muted">Hapus transaksi dengan tombol Hapus di tiap baris. Pemasukan (gaji) tidak bisa dihapus dari sini.</p></section>' +
  '</div>' +
  '<section class="card" style="margin-top:16px"><h2>Daftar transaksi</h2>' +
    '<div class="toolbar">' +
      '<div class="field"><label for="fltCat">Kategori</label><select id="fltCat"><option value="all">Semua kategori</option>' + categoryOptions(filter.category) + '</select></div>' +
      '<div class="field"><label for="fltType">Jenis</label><select id="fltType">' +
        '<option value="all"' + (filter.type === 'all' ? ' selected' : '') + '>Semua</option>' +
        '<option value="out"' + (filter.type === 'out' ? ' selected' : '') + '>Pengeluaran</option>' +
        '<option value="in"' + (filter.type === 'in' ? ' selected' : '') + '>Pemasukan</option></select></div>' +
      '<div class="field"><label for="fltQ">Cari nama</label><input id="fltQ" type="search" placeholder="cth. belanja" value="' + escapeHtml(filter.q) + '"></div>' +
    '</div>' +
    (list.length ? list.map(txRow).join('') : '<p class="muted">Tidak ada transaksi yang cocok dengan filter ini.</p>') +
  '</section>';
}

export function renderBudgets() {
  const income = totalIncome();
  const rows = state.budgets.map((b) => ({
    ...b, spent: spentByCategory(b.category), ...CATEGORIES[b.category],
  }));
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  const totalSpentCat = rows.reduce((s, r) => s + r.spent, 0);

  return '' +
  '<h1>Anggaran Bulanan</h1>' +
  '<p class="lede">Batas belanja tiap kategori untuk ' + MONTH_LABEL + '. Geser pengaturannya atau ketik ' +
    'angka baru — sisa anggaran dan persentase langsung berubah. Total anggaran ' +
    formatRupiah(totalLimit) + ' dari pemasukan ' + formatRupiah(income) + '.</p>' +
  '<div class="grid cols-3" style="margin-bottom:16px">' +
    '<section class="card"><div class="stat-label">Total anggaran</div><div class="big">' + formatRupiah(totalLimit) + '</div></section>' +
    '<section class="card"><div class="stat-label">Terpakai di kategori beranggaran</div><div class="big">' + formatRupiah(totalSpentCat) + '</div></section>' +
    '<section class="card"><div class="stat-label">Sisa anggaran</div><div class="big">' + formatRupiah(totalLimit - totalSpentCat) + '</div>' +
      '<p class="muted">' + pct(totalSpentCat, totalLimit) + '% dari total anggaran terpakai.</p></section>' +
  '</div>' +
  '<div class="grid cols-2">' +
  rows.map((r) => {
    const left = r.limit - r.spent;
    return '<section class="card"><div class="goal-head"><h2>' + r.icon + ' ' + r.label + '</h2>' +
      '<span class="chip ' + (left < 0 ? 'over' : left / r.limit < 0.2 ? 'warn' : '') + '">' +
      (left < 0 ? 'Lewat ' + formatShort(-left) : 'Sisa ' + formatShort(left)) + '</span></div>' +
      '<p><span class="big">' + formatRupiah(r.spent) + '</span> <span class="muted">dari ' + formatRupiah(r.limit) + '</span></p>' +
      '<div class="bar-track"><div class="bar-fill ' + barClass(r.spent, r.limit) + '" style="width:' +
      Math.min(100, pct(r.spent, r.limit)) + '%"></div></div>' +
      '<p class="muted">' + pct(r.spent, r.limit) + '% terpakai &middot; ' +
      pct(r.spent, totalIncome()) + '% dari pemasukan.</p>' +
      '<label class="muted" for="bud-' + r.category + '">Ubah batas bulanan: <strong>' + formatRupiah(r.limit) + '</strong></label>' +
      '<input type="range" id="bud-' + r.category + '" data-budget="' + r.category + '" min="0" max="5000000" step="50000" value="' + r.limit + '">' +
      '</section>';
  }).join('') +
  '</div>' +
  '<section class="card" style="margin-top:16px"><h2>Tips mengatur anggaran</h2>' +
    '<div class="tip"><strong>Aturan 50/30/20:</strong> bulan ini kebutuhan pokok keluarga ' +
    formatShort(totalSpentCat) + ' dari ' + formatShort(income) + ' pemasukan. Usahakan kebutuhan di bawah 50%, ' +
    'hiburan di bawah 30%, dan sisihkan minimal 20% untuk tabungan.</div>' +
    '<p class="muted">Kategori Belanja Harian dan Tagihan &amp; Utilitas adalah yang paling besar — ' +
    'cek struk belanja mingguan sebelum menaikkan batasnya.</p></section>';
}

export function renderGoals() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return '' +
  '<h1>Target Tabungan</h1>' +
  '<p class="lede">Empat target keluarga Prasetyo. Sudah terkumpul ' + formatRupiah(totalSaved) + ' dari total target ' +
    formatRupiah(totalTarget) + ' (' + pct(totalSaved, totalTarget) + '%). Tambah setoran ke target mana pun — ' +
    'bilah dan persentasenya langsung bergerak.</p>' +
  '<div class="grid cols-2">' +
  state.goals.map((g) => {
    const left = g.target - g.saved;
    return '<section class="card"><div class="goal-head"><h2>' + g.name + '</h2>' +
      '<span class="chip">' + pct(g.saved, g.target) + '%</span></div>' +
      '<p><span class="big">' + formatRupiah(g.saved) + '</span> <span class="muted">dari ' + formatRupiah(g.target) + '</span></p>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + pct(g.saved, g.target) + '%"></div></div>' +
      '<p class="muted">' + g.note + '</p>' +
      '<p class="muted">' + (left > 0 ? 'Kurang ' + formatRupiah(left) + ' lagi.' : 'Target tercapai!') + '</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        [100000, 250000, 500000].map((a) =>
          '<button class="btn small ghost" data-goal="' + g.id + '" data-amount="' + a + '">+ ' + formatShort(a) + '</button>').join('') +
      '</div>' +
      '<form data-goal-form="' + g.id + '" style="margin-top:10px;display:flex;gap:8px">' +
        '<input type="number" min="1000" step="1000" placeholder="Setoran lain (Rp)" aria-label="Setoran lain untuk ' + g.name + '" required>' +
        '<button class="btn small" type="submit">Setor</button>' +
      '</form></section>';
  }).join('') +
  '</div>' +
  '<section class="card" style="margin-top:16px"><h2>Rencana setoran rutin</h2>' +
    '<table class="plain"><thead><tr><th>Target</th><th class="num">Setoran / bulan</th><th>Perkiraan tercapai</th></tr></thead><tbody>' +
    '<tr><td>Dana Darurat</td><td class="num">Rp 1.500.000</td><td>Mei 2027</td></tr>' +
    '<tr><td>Liburan Keluarga</td><td class="num">Rp 700.000</td><td>Juni 2027</td></tr>' +
    '<tr><td>Pendidikan Anak</td><td class="num">Rp 900.000</td><td>November 2027</td></tr>' +
    '<tr><td>Renovasi Dapur</td><td class="num">Rp 1.000.000</td><td>Oktober 2027</td></tr>' +
    '</tbody></table>' +
    '<p class="muted">Total setoran rutin Rp 4.100.000 per bulan — diambil otomatis tiap tanggal 2 dari rekening gaji.</p></section>';
}

export function renderInsights() {
  const income = totalIncome();
  const spent = totalSpent();
  const months = TREND.map((m) => m.month === 'Nov' ? { ...m, spend: spent } : m);
  const rows = state.budgets
    .map((b) => ({ ...b, spent: spentByCategory(b.category), ...CATEGORIES[b.category] }))
    .sort((a, b) => b.spent - a.spent);
  const avgSpend = Math.round(months.slice(0, 5).reduce((s, m) => s + m.spend, 0) / 5);
  const biggest = rows[0];
  const topDay = [...state.transactions].filter((t) => !t.income)
    .reduce((best, t) => (t.amount > (best.amount || 0) ? t : best), {});
  const savingsRate = pct(income - spent, income);

  return '' +
  '<h1>Laporan &amp; Wawasan</h1>' +
  '<p class="lede">Tren enam bulan terakhir dan apa yang bisa keluarga Prasetyo perbaiki. ' +
    'Tingkat tabungan bulan ini ' + savingsRate + '% dari pemasukan.</p>' +
  '<div class="grid cols-3" style="margin-bottom:16px">' +
    '<section class="card"><div class="stat-label">Rata-rata belanja 5 bln lalu</div><div class="big">' + formatRupiah(avgSpend) + '</div></section>' +
    '<section class="card"><div class="stat-label">Belanja bulan ini vs rata-rata</div><div class="big">' +
      (spent > avgSpend ? '+' : '−') + formatShort(Math.abs(spent - avgSpend)) + '</div>' +
      '<p class="muted">' + (spent > avgSpend ? 'Di atas rata-rata — cek kategori terbesar.' : 'Di bawah rata-rata. Bagus!') + '</p></section>' +
    '<section class="card"><div class="stat-label">Tingkat tabungan</div><div class="big">' + savingsRate + '%</div>' +
      '<p class="muted">Target keluarga: 20% dari pemasukan.</p></section>' +
  '</div>' +
  '<section class="card"><h2>Tren pemasukan vs belanja (Jun–Nov 2026)</h2>' + trendChart(months) +
    '<div class="legend"><span><i style="background:#0f766e"></i>Pemasukan</span>' +
    '<span><i style="background:#b45309"></i>Belanja</span></div></section>' +
  '<div class="grid cols-2" style="margin-top:16px">' +
  '<section class="card"><h2>Tiga kategori terbesar</h2>' +
    '<table class="plain"><thead><tr><th>Kategori</th><th class="num">Belanja</th><th class="num">Bagian</th></tr></thead><tbody>' +
    rows.slice(0, 3).map((r) =>
      '<tr><td>' + r.icon + ' ' + r.label + '</td><td class="num">' + formatRupiah(r.spent) +
      '</td><td class="num">' + pct(r.spent, spent) + '%</td></tr>').join('') +
    '</tbody></table>' +
    '<p class="muted">Ketiganya memakai ' + pct(rows.slice(0, 3).reduce((s, r) => s + r.spent, 0), spent) +
    '% dari seluruh belanja bulan ini.</p></section>' +
  '<section class="card"><h2>Pengeluaran terbesar sekali transaksi</h2>' +
    '<p><span class="big">' + formatRupiah(topDay.amount || 0) + '</span></p>' +
    '<p>' + escapeHtml(topDay.name || '—') + ' &middot; ' + (topDay.date ? formatDate(topDay.date) : '') + '</p>' +
    '<p class="muted">Kategori terbesar bulan ini: <strong>' + biggest.label + '</strong> (' +
    formatRupiah(biggest.spent) + ', ' + pct(biggest.spent, spent) + '% dari belanja).</p></section>' +
  '</div>' +
  '<section class="card" style="margin-top:16px"><h2>Tiga saran untuk bulan depan</h2>' +
    '<div class="tip"><strong>1. Belanja harian sekali seminggu.</strong> Belanja ' + biggest.label.toLowerCase() +
    ' sudah ' + formatRupiah(biggest.spent) + ' — daftar belanja tertulis sebelum ke pasar biasanya memangkas 10–15%.</div>' +
    '<div class="tip"><strong>2. Masak bekal 3 hari seminggu.</strong> Makan di luar ' +
    formatRupiah(spentByCategory('dining')) + ' bulan ini; mengganti tiga kali makan luar dengan bekal menghemat sekitar Rp 300.000.</div>' +
    '<div class="tip"><strong>3. Naikkan setoran Dana Darurat.</strong> Sisa ' + formatRupiah(income - spent) +
    ' bulan ini cukup untuk menambah setoran Rp 500.000 tanpa mengganggu anggaran lain.</div></section>';
}
