// views.js — perender halaman DompetKeluarga.
// Setiap halaman dirender dari state (transaksi, anggaran, tujuan) sehingga
// angka di ringkasan, transaksi, anggaran, dan laporan selalu sama.

import { CATEGORIES, MONTHLY, categoryById, fmtDate, fmtRp, spentByCategory, sumBy } from './data.js';
import { barChart, donutChart } from './charts.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function monthTotals(state) {
  const income = sumBy(state.transactions, 'in');
  const expense = sumBy(state.transactions, 'out');
  return { income, expense, rest: income - expense, rate: income > 0 ? Math.round(((income - expense) / income) * 100) : 0 };
}

function statCard(label, value, sub, tone) {
  return '<div class="card stat ' + (tone || '') + '"><div class="stat-label">' + label + '</div>'
    + '<div class="stat-value">' + value + '</div><div class="stat-sub">' + sub + '</div></div>';
}

export function renderRingkasan(state) {
  const t = monthTotals(state);
  const spent = spentByCategory(state.transactions);
  const parts = CATEGORIES.map((c) => ({ label: c.name, value: spent[c.id] || 0, color: c.color }))
    .filter((p) => p.value > 0).sort((a, b) => b.value - a.value);
  const alerts = CATEGORIES.filter((c) => {
    const b = state.budgets[c.id] || c.budget;
    return b > 0 && (spent[c.id] || 0) / b >= 0.9;
  });
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  return '<section class="page-head"><h1>Ringkasan November 2026</h1>'
    + '<p>Uang Keluarga Santoso bulan ini — pemasukan, pengeluaran, dan sisa yang bisa ditabung.</p></section>'
    + '<div class="stat-grid">'
    + statCard('Pemasukan', fmtRp(t.income), 'Gaji + usaha sampingan', 'good')
    + statCard('Pengeluaran', fmtRp(t.expense), CATEGORIES.length + ' kategori', 'bad')
    + statCard('Sisa', fmtRp(t.rest), 'Siap ditabung bulan ini', 'good')
    + statCard('Tingkat tabungan', t.rate + '%', 'Dari total pemasukan', '')
    + '</div>'
    + '<div class="grid-2">'
    + '<div class="card"><h2>Pengeluaran per kategori</h2>' + donutChart(parts, 180)
    + '<ul class="legend">' + parts.map((p) => '<li><span class="dot" style="background:' + p.color + '"></span>' + esc(p.label) + '<strong>' + fmtRp(p.value) + '</strong></li>').join('') + '</ul></div>'
    + '<div class="card"><h2>Enam bulan terakhir</h2>' + barChart(MONTHLY, 190)
    + '<div class="chart-key"><span><i class="swatch in"></i>Pemasukan</span><span><i class="swatch out"></i>Pengeluaran</span></div>'
    + '<p class="muted">Pengeluaran November turun Rp 1.103.500 dibanding Oktober, dan tingkat tabungan naik ke ' + t.rate + '%.</p></div>'
    + '</div>'
    + '<div class="grid-2">'
    + '<div class="card"><h2>Pengingat anggaran</h2>'
    + (alerts.length
      ? '<ul class="alerts">' + alerts.map((c) => {
        const b = state.budgets[c.id] || c.budget;
        const s = spent[c.id] || 0;
        const pct = Math.round((s / b) * 100);
        return '<li><span class="dot" style="background:' + c.color + '"></span><div><strong>' + esc(c.name) + '</strong> sudah terpakai ' + pct + '% dari anggaran.<br><span class="muted">' + fmtRp(s) + ' dari ' + fmtRp(b) + '</span></div></li>';
      }).join('') + '</ul><p><a class="btn" href="#/anggaran">Atur anggaran &rarr;</a></p>'
      : '<p class="muted">Semua kategori masih di bawah 90% anggaran.</p>')
    + '</div>'
    + '<div class="card"><h2>Transaksi terbaru</h2>'
    + '<ul class="tx-list">' + recent.map((tx) => '<li><div><strong>' + esc(tx.desc) + '</strong><br><span class="muted">' + fmtDate(tx.date) + ' · ' + esc(tx.type === 'in' ? 'Pemasukan' : categoryById(tx.cat).name) + '</span></div><span class="' + (tx.type === 'in' ? 'amt-in' : 'amt-out') + '">' + (tx.type === 'in' ? '+' : '−') + fmtRp(tx.amount) + '</span></li>').join('') + '</ul>'
    + '<p><a class="btn" href="#/transaksi">Lihat semua transaksi &rarr;</a></p></div>'
    + '</div>';
}

export function renderTransaksi(state, filter) {
  const f = filter || {};
  let list = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  if (f.cat) list = list.filter((t) => t.cat === f.cat || (f.cat === 'gaji' && t.type === 'in'));
  if (f.type) list = list.filter((t) => t.type === f.type);
  if (f.q) {
    const q = f.q.toLowerCase();
    list = list.filter((t) => t.desc.toLowerCase().includes(q));
  }
  const rows = list.map((tx) => '<tr><td>' + fmtDate(tx.date) + '</td><td>' + esc(tx.desc) + '</td><td>' + esc(tx.type === 'in' ? 'Pemasukan' : categoryById(tx.cat).name) + '</td>'
    + '<td class="' + (tx.type === 'in' ? 'amt-in' : 'amt-out') + '">' + (tx.type === 'in' ? '+' : '−') + fmtRp(tx.amount) + '</td>'
    + '<td><button class="btn-danger" data-del="' + tx.id + '" aria-label="Hapus ' + esc(tx.desc) + '">Hapus</button></td></tr>').join('');
  return '<section class="page-head"><h1>Transaksi</h1>'
    + '<p>' + state.transactions.length + ' transaksi November 2026 — ' + fmtRp(sumBy(state.transactions, 'in')) + ' masuk, ' + fmtRp(sumBy(state.transactions, 'out')) + ' keluar.</p></section>'
    + '<div class="card"><h2>Tambah transaksi</h2>'
    + '<form id="add-tx" class="form-grid">'
    + '<label>Tanggal<input type="date" name="date" value="2026-11-28" min="2026-11-01" max="2026-11-30" required></label>'
    + '<label>Keterangan<input type="text" name="desc" maxlength="80" placeholder="cth. Belanja di pasar" required></label>'
    + '<label>Kategori<select name="cat">' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + esc(c.name) + '</option>').join('') + '<option value="gaji">Pemasukan</option></select></label>'
    + '<label>Jenis<select name="type"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></label>'
    + '<label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="500" placeholder="150000" required></label>'
    + '<button class="btn-primary" type="submit">Simpan transaksi</button>'
    + '</form><p class="muted" id="add-tx-msg"></p></div>'
    + '<div class="card"><h2>Daftar transaksi</h2>'
    + '<div class="filters"><label>Kategori <select id="f-cat"><option value="">Semua</option>'
    + CATEGORIES.map((c) => '<option value="' + c.id + '"' + (f.cat === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('')
    + '<option value="gaji"' + (f.cat === 'gaji' ? ' selected' : '') + '>Pemasukan</option></select></label>'
    + '<label>Jenis <select id="f-type"><option value="">Semua</option><option value="in"' + (f.type === 'in' ? ' selected' : '') + '>Pemasukan</option><option value="out"' + (f.type === 'out' ? ' selected' : '') + '>Pengeluaran</option></select></label>'
    + '<label>Cari <input id="f-q" type="search" placeholder="cth. Indomaret" value="' + esc(f.q || '') + '"></label></div>'
    + (list.length
      ? '<div class="table-wrap"><table><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Jumlah</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>'
      : '<p class="muted">Tidak ada transaksi yang cocok dengan filter ini.</p>')
    + '</div>';
}

export function renderAnggaran(state) {
  const spent = spentByCategory(state.transactions);
  const totalBudget = CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] || c.budget), 0);
  const totalSpent = CATEGORIES.reduce((s, c) => s + (spent[c.id] || 0), 0);
  const rows = CATEGORIES.map((c) => {
    const b = state.budgets[c.id] || c.budget;
    const s = spent[c.id] || 0;
    const pct = Math.min(100, Math.round((s / b) * 100));
    const over = s > b;
    return '<div class="budget-row"><div class="budget-head"><span class="dot" style="background:' + c.color + '"></span><strong>' + esc(c.name) + '</strong>'
      + '<span class="muted">' + fmtRp(s) + ' dari ' + fmtRp(b) + '</span><span class="pct ' + (over ? 'over' : '') + '">' + pct + '%</span></div>'
      + '<div class="bar"><i style="width:' + pct + '%;background:' + c.color + '"></i></div>'
      + '<form class="budget-edit" data-budget="' + c.id + '"><label>Ubah anggaran <input type="number" name="amount" min="0" step="50000" value="' + b + '" aria-label="Anggaran ' + esc(c.name) + '"></label><button class="btn" type="submit">Simpan</button>'
      + (over ? '<span class="over-note">Melebihi anggaran ' + fmtRp(s - b) + '</span>' : '<span class="muted">Sisa ' + fmtRp(b - s) + '</span>') + '</form></div>';
  }).join('');
  return '<section class="page-head"><h1>Anggaran November 2026</h1>'
    + '<p>Total terpakai ' + fmtRp(totalSpent) + ' dari ' + fmtRp(totalBudget) + ' anggaran belanja — ' + Math.round((totalSpent / totalBudget) * 100) + '% dari rencana.</p></section>'
    + '<div class="card"><h2>Per kategori</h2>' + rows + '</div>'
    + '<div class="card"><h2>Cara kerja anggaran</h2><p>Setiap kategori punya batas bulanan. Bilah menunjukkan pemakaian dari transaksi yang sudah dicatat; mengubah angka lalu menekan Simpan langsung memperbarui batasnya dan tersimpan di peramban ini. Anggaran bukan pengeluaran: uang yang tidak terpakai menjadi sisa bulan ini.</p></div>';
}

export function renderTujuan(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const cards = state.goals.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const left = g.target - g.saved;
    return '<div class="card goal"><h2>' + esc(g.name) + '</h2><p class="muted">' + esc(g.note) + '</p>'
      + '<div class="goal-nums"><strong>' + fmtRp(g.saved) + '</strong><span class="muted"> dari ' + fmtRp(g.target) + '</span></div>'
      + '<div class="bar big"><i style="width:' + pct + '%;background:#16a34a"></i></div>'
      + '<p class="' + (left <= 0 ? 'done' : 'muted') + '">' + (left <= 0 ? 'Tercapai — selamat!' : pct + '% tercapai · kurang ' + fmtRp(left)) + '</p>'
      + '<form class="goal-add" data-goal="' + g.id + '"><label>Tambah setoran (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="100000" required></label><button class="btn-primary" type="submit">Tambah</button></form></div>';
  }).join('');
  return '<section class="page-head"><h1>Tujuan tabungan</h1>'
    + '<p>Sudah terkumpul ' + fmtRp(totalSaved) + ' dari ' + fmtRp(totalTarget) + ' target — ' + Math.round((totalSaved / totalTarget) * 100) + '% dari semua tujuan.</p></section>'
    + '<div class="goal-grid">' + cards + '</div>'
    + '<div class="card"><h2>Aturan main</h2><p>Setoran menambah saldo tujuan dan tersimpan di peramban ini. Sisa bulan November (' + fmtRp(monthTotals(state).rest) + ') bisa langsung dialokasikan ke tujuan di atas — dana darurat didahulukan sampai penuh, baru liburan dan DP rumah.</p></div>';
}

export function renderLaporan(state) {
  const t = monthTotals(state);
  const spent = spentByCategory(state.transactions);
  const top = CATEGORIES.map((c) => ({ name: c.name, color: c.color, value: spent[c.id] || 0 }))
    .sort((a, b) => b.value - a.value).slice(0, 3);
  const rows = MONTHLY.map((m) => '<tr><td>' + m.month + '</td><td class="amt-in">' + fmtRp(m.income) + '</td><td class="amt-out">' + fmtRp(m.expense) + '</td><td><strong>' + fmtRp(m.income - m.expense) + '</strong></td><td>' + Math.round(((m.income - m.expense) / m.income) * 100) + '%</td></tr>').join('');
  const avgExpense = Math.round(MONTHLY.reduce((s, m) => s + m.expense, 0) / MONTHLY.length);
  return '<section class="page-head"><h1>Laporan November 2026</h1>'
    + '<p>Pemasukan ' + fmtRp(t.income) + ', pengeluaran ' + fmtRp(t.expense) + ', sisa ' + fmtRp(t.rest) + ' — bulan paling hemat dalam enam bulan terakhir.</p></section>'
    + '<div class="grid-2"><div class="card"><h2>Pemasukan lawan pengeluaran</h2>' + barChart(MONTHLY, 190)
    + '<div class="chart-key"><span><i class="swatch in"></i>Pemasukan</span><span><i class="swatch out"></i>Pengeluaran</span></div></div>'
    + '<div class="card"><h2>Tiga kategori terbesar</h2><ol class="top-list">'
    + top.map((c, i) => '<li><span class="rank">' + (i + 1) + '</span><span class="dot" style="background:' + c.color + '"></span>' + esc(c.name) + '<strong>' + fmtRp(c.value) + '</strong></li>').join('')
    + '</ol><p class="muted">Belanja harian tetap yang terbesar (' + Math.round((top[0].value / t.expense) * 100) + '% dari pengeluaran), diikuti sekolah anak dan cicilan motor — ketiganya kebutuhan pokok, bukan gaya hidup.</p></div></div>'
    + '<div class="card"><h2>Enam bulan terakhir</h2><div class="table-wrap"><table><thead><tr><th>Bulan</th><th>Pemasukan</th><th>Pengeluaran</th><th>Sisa</th><th>Tabungan</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
    + '<p class="muted">Rata-rata pengeluaran enam bulan: ' + fmtRp(avgExpense) + ' per bulan. November di bawah rata-rata ' + fmtRp(avgExpense - t.expense) + ' — terutama karena tidak ada pengeluaran kesehatan besar dan hiburan terkendali.</p></div>'
    + '<div class="card"><h2>Yang bisa diperbaiki bulan depan</h2><ul class="tips"><li><strong>Belanja harian:</strong> belanja mingguan sekali jalan dengan daftar belanja bisa menekan Rp 150.000–Rp 200.000.</li><li><strong>Transportasi:</strong> servis motor sudah selesai; bensin mingguan bisa dijaga di Rp 150.000.</li><li><strong>Internet &amp; HP:</strong> paket keluarga lebih murah daripada pulsa terpisah — hemat sekitar Rp 50.000 per bulan.</li></ul></div>';
}
