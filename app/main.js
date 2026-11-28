// main.js — pengendali DompetKeluarga: rute hash, render, dan formulir.
// Semua perubahan (tambah transaksi, ubah anggaran, setoran tujuan) disimpan
// ke penyimpanan lokal dan langsung mengubah semua halaman.

import { loadState, saveState } from './data.js';
import { renderAnggaran, renderLaporan, renderRingkasan, renderTransaksi, renderTujuan } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];
let state = loadState();
let txFilter = { cat: '', type: '', q: '' };

const ROUTES = {
  '/ringkasan': renderRingkasan,
  '/transaksi': renderTransaksi,
  '/anggaran': renderAnggaran,
  '/tujuan': renderTujuan,
  '/laporan': renderLaporan,
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/ringkasan';
  return ROUTES[hash] ? hash : '/ringkasan';
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  app.innerHTML = route === '/transaksi' ? view(state, txFilter) : view(state);
  for (const a of navLinks) a.classList.toggle('active', a.getAttribute('href') === '#' + route);
  window.scrollTo(0, 0);
}

function rerender() {
  saveState(state);
  render();
}

app.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const form = ev.target;
  const data = new FormData(form);
  if (form.id === 'add-tx') {
    const amount = Math.round(Number(data.get('amount')));
    const date = String(data.get('date') || '2026-11-28');
    const desc = String(data.get('desc') || '').trim();
    const cat = String(data.get('cat') || 'belanja');
    const type = data.get('type') === 'in' ? 'in' : 'out';
    if (!desc || !amount || amount <= 0) return;
    state.transactions.push({
      id: 't' + Date.now().toString(36),
      date, desc, cat: type === 'in' ? 'gaji' : cat, type, amount,
    });
    rerender();
    const msg = document.getElementById('add-tx-msg');
    if (msg) msg.textContent = 'Transaksi tersimpan: ' + desc + ' (' + (type === 'in' ? '+' : '−') + 'Rp ' + amount.toLocaleString('id-ID') + ').';
  } else if (form.dataset.budget) {
    const amount = Math.round(Number(data.get('amount')));
    if (Number.isFinite(amount) && amount >= 0) {
      state.budgets[form.dataset.budget] = amount;
      rerender();
    }
  } else if (form.dataset.goal) {
    const amount = Math.round(Number(data.get('amount')));
    if (!amount || amount <= 0) return;
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    if (goal) {
      goal.saved += amount;
      rerender();
    }
  }
});

app.addEventListener('click', (ev) => {
  const del = ev.target.closest('[data-del]');
  if (del) {
    const tx = state.transactions.find((t) => t.id === del.dataset.del);
    if (tx && confirm('Hapus transaksi "' + tx.desc + '"?')) {
      state.transactions = state.transactions.filter((t) => t.id !== tx.id);
      rerender();
    }
  }
});

app.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el.id === 'f-cat') { txFilter.cat = el.value; render(); }
  if (el.id === 'f-type') { txFilter.type = el.value; render(); }
});

app.addEventListener('input', (ev) => {
  if (ev.target.id === 'f-q') {
    txFilter.q = ev.target.value;
    const pos = ev.target.selectionStart;
    render();
    const next = document.getElementById('f-q');
    if (next) { next.focus(); next.setSelectionRange(pos, pos); }
  }
});

window.addEventListener('hashchange', render);
render();
