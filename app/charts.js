// charts.js — grafik SVG buatan tangan untuk DompetKeluarga.
// Tidak ada pustaka grafik: donat dan batang digambar dari angka mentah.

export function donutChart(parts, size) {
  // parts: [{label, value, color}]. Mengembalikan string SVG.
  const total = parts.reduce((s, p) => s + p.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const hole = r - 34;
  if (total <= 0) {
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Tidak ada pengeluaran"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#e7e5e4" stroke-width="34"/></svg>';
  }
  let angle = -Math.PI / 2;
  let arcs = '';
  for (const p of parts) {
    if (p.value <= 0) continue;
    const frac = p.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    arcs += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke="' + p.color + '" stroke-width="34"/>';
    angle = a1;
  }
  const pct = Math.round((parts[0] ? parts[0].value / total : 0) * 100);
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Donat pengeluaran per kategori">'
    + arcs
    + '<circle cx="' + cx + '" cy="' + cy + '" r="' + hole + '" fill="#fffdf8"/>'
    + '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="26" font-weight="800" fill="#1c1917">' + pct + '%</text>'
    + '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="12" fill="#78716c">kategori terbesar</text>'
    + '</svg>';
}

export function barChart(months, height) {
  // months: [{month, income, expense}]. Dua batang per bulan.
  const width = 640;
  const padL = 8;
  const padB = 26;
  const padT = 14;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.expense))) * 1.05;
  const plotH = height - padT - padB;
  const slot = (width - padL * 2) / months.length;
  const barW = Math.min(26, slot / 3);
  let bars = '';
  let labels = '';
  months.forEach((m, i) => {
    const x = padL + i * slot + slot / 2;
    const hIn = (m.income / max) * plotH;
    const hOut = (m.expense / max) * plotH;
    const yBase = padT + plotH;
    bars += '<rect x="' + (x - barW - 3).toFixed(1) + '" y="' + (yBase - hIn).toFixed(1) + '" width="' + barW + '" height="' + hIn.toFixed(1) + '" rx="3" fill="#16a34a"/>';
    bars += '<rect x="' + (x + 3).toFixed(1) + '" y="' + (yBase - hOut).toFixed(1) + '" width="' + barW + '" height="' + hOut.toFixed(1) + '" rx="3" fill="#dc2626"/>';
    labels += '<text x="' + x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-size="12" fill="#78716c">' + m.month.replace(' 2026', '') + '</text>';
  });
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Grafik pemasukan dan pengeluaran enam bulan terakhir" style="width:100%;height:auto">'
    + '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (width - padL) + '" y2="' + (padT + plotH) + '" stroke="#e7e5e4" stroke-width="1"/>'
    + bars + labels + '</svg>';
}
