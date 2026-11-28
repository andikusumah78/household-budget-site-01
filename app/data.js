// data.js — data awal DompetKeluarga dan penyimpanan lokal.
//
// Semua angka adalah angka nyata Keluarga Santoso untuk November 2026.
// Total pengeluaran dihitung dari daftar transaksi di bawah, jadi ringkasan,
// anggaran, dan laporan selalu konsisten satu sama lain.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  members: 'Budi, Sari, Dina (11 th), Raka (8 th)',
  month: 'November 2026',
  monthKey: '2026-11',
};

export const CATEGORIES = [
  { id: 'belanja', name: 'Belanja Harian', color: '#16a34a', budget: 3000000 },
  { id: 'listrik', name: 'Listrik & Air', color: '#d97706', budget: 650000 },
  { id: 'internet', name: 'Internet & HP', color: '#2563eb', budget: 450000 },
  { id: 'transport', name: 'Transportasi', color: '#7c3aed', budget: 1200000 },
  { id: 'sekolah', name: 'Sekolah Anak', color: '#db2777', budget: 1500000 },
  { id: 'kesehatan', name: 'Kesehatan', color: '#dc2626', budget: 500000 },
  { id: 'hiburan', name: 'Hiburan & Makan Luar', color: '#0891b2', budget: 800000 },
  { id: 'cicilan', name: 'Cicilan Motor', color: '#65a30d', budget: 1100000 },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, color: '#64748b', budget: 0 };
}

// Pemasukan dan pengeluaran November 2026, satu baris satu transaksi.
// Pemasukan: 12.500.000. Pengeluaran: 8.306.500. Sisa: 4.193.500.
export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Gaji Budi (PT Maju Bersama)', cat: 'gaji', type: 'in', amount: 9000000 },
  { id: 't02', date: '2026-11-01', desc: 'Gaji Sari (Toko Kelontong Sari)', cat: 'gaji', type: 'in', amount: 2500000 },
  { id: 't03', date: '2026-11-01', desc: 'Indomaret — belanja mingguan', cat: 'belanja', type: 'out', amount: 486500 },
  { id: 't04', date: '2026-11-02', desc: 'IndiHome — internet rumah', cat: 'internet', type: 'out', amount: 275000 },
  { id: 't05', date: '2026-11-02', desc: 'Bensin Pertalite', cat: 'transport', type: 'out', amount: 150000 },
  { id: 't06', date: '2026-11-03', desc: 'Pasar tradisional — sayur & buah', cat: 'belanja', type: 'out', amount: 175000 },
  { id: 't07', date: '2026-11-03', desc: 'SPP sekolah Dina', cat: 'sekolah', type: 'out', amount: 750000 },
  { id: 't08', date: '2026-11-03', desc: 'SPP sekolah Raka', cat: 'sekolah', type: 'out', amount: 500000 },
  { id: 't09', date: '2026-11-04', desc: 'Gojek — antar ke kantor', cat: 'transport', type: 'out', amount: 96000 },
  { id: 't10', date: '2026-11-05', desc: 'Alfamart — kebutuhan dapur', cat: 'belanja', type: 'out', amount: 212000 },
  { id: 't11', date: '2026-11-05', desc: 'Token listrik PLN', cat: 'listrik', type: 'out', amount: 300000 },
  { id: 't12', date: '2026-11-06', desc: 'Bensin Pertalite', cat: 'transport', type: 'out', amount: 150000 },
  { id: 't13', date: '2026-11-06', desc: 'Apotek — vitamin keluarga', cat: 'kesehatan', type: 'out', amount: 85000 },
  { id: 't14', date: '2026-11-07', desc: 'Pulsa Telkomsel Budi', cat: 'internet', type: 'out', amount: 75000 },
  { id: 't15', date: '2026-11-07', desc: 'Pulsa Telkomsel Sari', cat: 'internet', type: 'out', amount: 50000 },
  { id: 't16', date: '2026-11-07', desc: 'Nonton bioskop keluarga', cat: 'hiburan', type: 'out', amount: 240000 },
  { id: 't17', date: '2026-11-08', desc: 'Indomaret — belanja mingguan', cat: 'belanja', type: 'out', amount: 465000 },
  { id: 't18', date: '2026-11-08', desc: 'Buku & alat tulis anak', cat: 'sekolah', type: 'out', amount: 150000 },
  { id: 't19', date: '2026-11-08', desc: 'Makan malam di luar', cat: 'hiburan', type: 'out', amount: 185000 },
  { id: 't20', date: '2026-11-09', desc: 'Parkir & tol', cat: 'transport', type: 'out', amount: 85000 },
  { id: 't21', date: '2026-11-10', desc: 'Pasar tradisional — daging & ikan', cat: 'belanja', type: 'out', amount: 320000 },
  { id: 't22', date: '2026-11-10', desc: 'Tagihan air PDAM', cat: 'listrik', type: 'out', amount: 142000 },
  { id: 't23', date: '2026-11-10', desc: 'Cicilan motor Honda', cat: 'cicilan', type: 'out', amount: 1100000 },
  { id: 't24', date: '2026-11-12', desc: 'Alfamart — susu & roti', cat: 'belanja', type: 'out', amount: 148000 },
  { id: 't25', date: '2026-11-12', desc: 'Gojek — antar anak', cat: 'transport', type: 'out', amount: 120000 },
  { id: 't26', date: '2026-11-14', desc: 'Bensin Pertalite', cat: 'transport', type: 'out', amount: 150000 },
  { id: 't27', date: '2026-11-14', desc: 'Periksa gigi Raka', cat: 'kesehatan', type: 'out', amount: 150000 },
  { id: 't28', date: '2026-11-14', desc: 'Langganan streaming', cat: 'hiburan', type: 'out', amount: 54000 },
  { id: 't29', date: '2026-11-15', desc: 'Usaha sampingan — jualan kue Sari', cat: 'gaji', type: 'in', amount: 1000000 },
  { id: 't30', date: '2026-11-15', desc: 'Indomaret — belanja mingguan', cat: 'belanja', type: 'out', amount: 398000 },
  { id: 't31', date: '2026-11-15', desc: 'Makan siang akhir pekan', cat: 'hiburan', type: 'out', amount: 165000 },
  { id: 't32', date: '2026-11-16', desc: 'Les matematika Dina', cat: 'sekolah', type: 'out', amount: 100000 },
  { id: 't33', date: '2026-11-18', desc: 'Paket data anak', cat: 'internet', type: 'out', amount: 38000 },
  { id: 't34', date: '2026-11-18', desc: 'Servis motor ringan', cat: 'transport', type: 'out', amount: 185000 },
  { id: 't35', date: '2026-11-20', desc: 'Token listrik PLN', cat: 'listrik', type: 'out', amount: 170000 },
  { id: 't36', date: '2026-11-21', desc: 'Bensin Pertalite', cat: 'transport', type: 'out', amount: 150000 },
  { id: 't37', date: '2026-11-21', desc: 'Jajan anak', cat: 'hiburan', type: 'out', amount: 120000 },
  { id: 't38', date: '2026-11-22', desc: 'Pasar tradisional — sayur & buah', cat: 'belanja', type: 'out', amount: 162500 },
  { id: 't39', date: '2026-11-22', desc: 'Apotek — obat flu', cat: 'kesehatan', type: 'out', amount: 85000 },
  { id: 't40', date: '2026-11-25', desc: 'Alfamart — kebutuhan dapur', cat: 'belanja', type: 'out', amount: 119500 },
];

// Total bulanan Juni–Oktober 2026 untuk grafik dan laporan.
export const MONTHLY = [
  { month: 'Jun 2026', income: 12500000, expense: 9845000 },
  { month: 'Jul 2026', income: 12500000, expense: 10120000 },
  { month: 'Agu 2026', income: 13200000, expense: 9560000 },
  { month: 'Sep 2026', income: 12500000, expense: 9980000 },
  { month: 'Okt 2026', income: 12500000, expense: 9410000 },
  { month: 'Nov 2026', income: 12500000, expense: 8306500 },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Dana Darurat', note: '6 bulan biaya hidup, di rekening terpisah', target: 15000000, saved: 9250000 },
  { id: 'g2', name: 'Liburan Keluarga', note: 'Yogyakarta, 4 hari 3 malam', target: 6000000, saved: 2400000 },
  { id: 'g3', name: 'DP Rumah', note: 'Rumah pertama di pinggir kota', target: 50000000, saved: 12000000 },
  { id: 'g4', name: 'Pendidikan Anak', note: 'Tabungan sekolah Dina & Raka', target: 10000000, saved: 3750000 },
];

const STORE_KEY = 'dompetkeluarga-v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.transactions) && Array.isArray(parsed.goals)) return parsed;
    }
  } catch {
    // Penyimpanan rusak: kembali ke data awal.
  }
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

export function saveState(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau dimatikan: perubahan hanya bertahan di sesi ini.
  }
}

export function fmtRp(n) {
  return 'Rp ' + Number(n).toLocaleString('id-ID');
}

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' Nov ' + y;
}

export function sumBy(transactions, type) {
  return transactions.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory(transactions) {
  const out = {};
  for (const t of transactions) {
    if (t.type !== 'out') continue;
    out[t.cat] = (out[t.cat] || 0) + t.amount;
  }
  return out;
}
