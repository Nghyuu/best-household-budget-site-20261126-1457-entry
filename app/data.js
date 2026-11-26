// Data keluarga Prasetyo: pemasukan, transaksi, anggaran, dan target tabungan.
// Semua angka dalam rupiah (IDR) untuk November 2026. Data hidup di memori sesi
// ini saja; menambah, mengubah, atau menghapus transaksi memperbarui semua total.

export const MONTH_LABEL = 'November 2026';
export const FAMILY = {
  name: 'Keluarga Prasetyo',
  members: 4,
  city: 'Jakarta',
  month: MONTH_LABEL,
};

export const CATEGORIES = {
  groceries:   { label: 'Belanja Harian', icon: '🛒', color: '#0f766e' },
  dining:      { label: 'Makan di Luar', icon: '🍜', color: '#b45309' },
  transport:   { label: 'Transportasi',  icon: '🚌', color: '#2563eb' },
  bills:       { label: 'Tagihan & Utilitas', icon: '💡', color: '#7c3aed' },
  education:   { label: 'Pendidikan',    icon: '📚', color: '#db2777' },
  health:      { label: 'Kesehatan',     icon: '💊', color: '#dc2626' },
  fun:         { label: 'Hiburan',        icon: '🎬', color: '#0891b2' },
  clothing:    { label: 'Pakaian',        icon: '👕', color: '#65a30d' },
  other:       { label: 'Lainnya',        icon: '🧾', color: '#64748b' },
};

export const INCOME = [
  { label: 'Gaji Ayah (Budi)', amount: 12000000 },
  { label: 'Gaji Ibu (Sari)', amount: 4500000 },
  { label: 'Freelance desain Ibu', amount: 1800000 },
  { label: 'Bunga & cashback', amount: 220000 },
];

export const BUDGETS = [
  { category: 'groceries', limit: 3200000 },
  { category: 'dining',    limit: 1200000 },
  { category: 'transport', limit: 1500000 },
  { category: 'bills',     limit: 2100000 },
  { category: 'education', limit: 2500000 },
  { category: 'health',    limit: 800000 },
  { category: 'fun',       limit: 900000 },
  { category: 'clothing',  limit: 600000 },
];

export const GOALS = [
  { id: 'emergency', name: 'Dana Darurat', target: 50000000, saved: 32500000,
    note: 'Enam bulan biaya hidup, disimpan di rekening terpisah.' },
  { id: 'holiday', name: 'Liburan Keluarga ke Yogyakarta', target: 12000000, saved: 7800000,
    note: 'Berangkat Juni 2027: kereta, hotel 3 malam, dan tiket wisata.' },
  { id: 'education', name: 'Pendidikan Anak', target: 20000000, saved: 9200000,
    note: 'Biaya masuk SMP Raka tahun ajaran baru.' },
  { id: 'kitchen', name: 'Renovasi Dapur', target: 15000000, saved: 4500000,
    note: 'Ganti kompor, meja dapur, dan rak piring.' },
];

export const TREND = [
  { month: 'Jun', income: 17800000, spend: 12900000 },
  { month: 'Jul', income: 18200000, spend: 13400000 },
  { month: 'Agu', income: 18000000, spend: 14200000 },
  { month: 'Sep', income: 18500000, spend: 13100000 },
  { month: 'Okt', income: 18200000, spend: 13800000 },
  { month: 'Nov', income: 18520000, spend: 0 }, // November diisi dari transaksi
];

let nextId = 100;

export const state = {
  transactions: [
    { id: 1,  date: '2026-11-25', name: 'Belanja mingguan Super Indo', category: 'groceries', amount: 486000 },
    { id: 2,  date: '2026-11-25', name: 'Bensin Pertalite', category: 'transport', amount: 150000 },
    { id: 3,  date: '2026-11-24', name: 'Makan malam di warteg langganan', category: 'dining', amount: 87000 },
    { id: 4,  date: '2026-11-24', name: 'Les matematika Raka', category: 'education', amount: 450000 },
    { id: 5,  date: '2026-11-23', name: 'Listrik PLN (token)', category: 'bills', amount: 350000 },
    { id: 6,  date: '2026-11-23', name: 'Belanja pasar tradisional', category: 'groceries', amount: 214500 },
    { id: 7,  date: '2026-11-22', name: 'Nonton bioskop keluarga', category: 'fun', amount: 260000 },
    { id: 8,  date: '2026-11-22', name: 'Parkir & tol akhir pekan', category: 'transport', amount: 98000 },
    { id: 9,  date: '2026-11-21', name: 'Vitamin & obat flu Naya', category: 'health', amount: 132000 },
    { id: 10, date: '2026-11-21', name: 'Belanja mingguan Hypermart', category: 'groceries', amount: 512000 },
    { id: 11, date: '2026-11-20', name: 'Internet IndiHome', category: 'bills', amount: 389000 },
    { id: 12, date: '2026-11-20', name: 'GoFood makan siang kantor', category: 'dining', amount: 64000 },
    { id: 13, date: '2026-11-19', name: 'Buku & alat tulis Naya', category: 'education', amount: 178000 },
    { id: 14, date: '2026-11-19', name: 'Seragam sekolah Raka', category: 'clothing', amount: 285000 },
    { id: 15, date: '2026-11-18', name: 'Air PDAM', category: 'bills', amount: 142000 },
    { id: 16, date: '2026-11-18', name: 'Belanja sayur & buah', category: 'groceries', amount: 189000 },
    { id: 17, date: '2026-11-17', name: 'Langganan streaming keluarga', category: 'fun', amount: 149000 },
    { id: 18, date: '2026-11-17', name: 'Ojek online antar anak', category: 'transport', amount: 76000 },
    { id: 19, date: '2026-11-16', name: 'Makan malam resto keluarga', category: 'dining', amount: 312000 },
    { id: 20, date: '2026-11-15', name: 'Belanja bulanan Alfamart', category: 'groceries', amount: 423000 },
    { id: 21, date: '2026-11-14', name: 'Periksa gigi Budi', category: 'health', amount: 250000 },
    { id: 22, date: '2026-11-13', name: 'Uang saku & jajan anak', category: 'other', amount: 200000 },
    { id: 23, date: '2026-11-12', name: 'Bensin motor Sari', category: 'transport', amount: 60000 },
    { id: 24, date: '2026-11-10', name: 'Kursus renang Naya', category: 'education', amount: 300000 },
    { id: 25, date: '2026-11-08', name: 'Belanja mingguan Super Indo', category: 'groceries', amount: 467500 },
    { id: 26, date: '2026-11-05', name: 'Iuran RT & keamanan', category: 'bills', amount: 150000 },
    { id: 27, date: '2026-11-03', name: 'Makan siang keluarga di mal', category: 'dining', amount: 245000 },
    { id: 28, date: '2026-11-01', name: 'Gaji masuk — Budi', category: 'income', amount: 12000000, income: true },
    { id: 29, date: '2026-11-01', name: 'Gaji masuk — Sari', category: 'income', amount: 4500000, income: true },
    { id: 30, date: '2026-11-02', name: 'Transfer ke Dana Darurat', category: 'other', amount: 1500000 },
  ],
  budgets: BUDGETS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
};

export function totalIncome() {
  return INCOME.reduce((sum, item) => sum + item.amount, 0);
}

export function totalSpent() {
  return state.transactions
    .filter((t) => !t.income)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function spentByCategory(category) {
  return state.transactions
    .filter((t) => !t.income && t.category === category)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function addTransaction(tx) {
  const entry = { id: nextId++, ...tx };
  state.transactions.unshift(entry);
  return entry;
}

export function removeTransaction(id) {
  const index = state.transactions.findIndex((t) => t.id === id);
  if (index >= 0) state.transactions.splice(index, 1);
}

export function setBudgetLimit(category, limit) {
  const row = state.budgets.find((b) => b.category === category);
  if (row) row.limit = Math.max(0, limit);
}

export function contributeToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal && amount > 0) goal.saved = Math.min(goal.target, goal.saved + amount);
  return goal;
}

export function formatRupiah(amount) {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(amount);
}

export function formatShort(amount) {
  if (amount >= 1000000) return 'Rp ' + (amount / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (amount >= 1000) return 'Rp ' + Math.round(amount / 1000) + ' rb';
  return formatRupiah(amount);
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return d + ' ' + names[m - 1] + ' ' + y;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
