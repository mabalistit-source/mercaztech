// ייצוא דו״ח שעות ל-PDF ול-Excel — משותף לטופס (merkaztech-hours-report.html) ולדף המנהלת (merkaztech-hours-admin.html).
// דורש את הספריות html2canvas, jspdf ו-xlsx (נטענות מ-cdnjs בכל אחד מהדפים).
// D = { mon, year, name, tz, inst, contr, mgr, notes, total, days, rows:[{d,w,f,t,sum,s,n,we}] }
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mins = (a, b) => { if (!a || !b) return null; const [h1, m1] = a.split(':').map(Number), [h2, m2] = b.split(':').map(Number); let d = (h2 * 60 + m2) - (h1 * 60 + m1); if (d < 0) d += 1440; return d; };
  const fmt = m => Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
  const fname = (D, ext) => `דוח-שעות-${D.mon}-${D.year}${D.name ? '-' + String(D.name).replace(/[^\p{L}\p{N} _-]/gu, '').trim() : ''}.${ext}`;
  const cell = 'border:1px solid #444;padding:3px 5px;text-align:center';

  async function pdf(D, sig) {
    if (!window.jspdf || !window.html2canvas) throw new Error('ספריית ה-PDF לא נטענה — בדקו חיבור לאינטרנט');
    const pv = document.createElement('div');
    pv.style.cssText = 'position:fixed;top:0;left:-10000px;width:794px;background:#fff;color:#000;font:13px/1.35 Heebo,Arial,sans-serif;direction:rtl;padding:36px 40px';
    pv.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #000;padding-bottom:6px;margin-bottom:10px"><span style="display:flex;align-items:center;gap:12px"><img src="./hours-logo.jpg" style="height:56px"><b style="font-size:22px">דו״ח שעות חודשי</b></span><span style="font-size:15px">לחודש: <b>${esc(D.mon)} ${esc(D.year)}</b></span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 24px;margin-bottom:10px;font-size:13px">
    <div>שם העובד/ת: <b>${esc(D.name)}</b></div><div>ת.ז.: <b>${esc(D.tz)}</b></div>
    <div>שם המוסד: <b>${esc(D.inst)}</b></div><div>שם הקבלן המבצע: <b>${esc(D.contr)}</b></div></div>
    <table style="width:100%;border-collapse:collapse;font-size:11.5px"><thead><tr style="background:#eee">${['תאריך', 'יום', 'משעה', 'עד שעה', 'סה״כ שעות', 'חתימה', 'הערות'].map(h => `<th style="${cell}">${h}</th>`).join('')}</tr></thead>
    <tbody>${D.rows.map(r => `<tr style="${r.we ? 'background:#f3f3f3' : ''}"><td style="${cell}">${esc(r.d)}</td><td style="${cell}">${esc(r.w)}</td><td style="${cell}">${esc(r.f)}</td><td style="${cell}">${esc(r.t)}</td><td style="${cell};font-weight:700">${esc(r.sum)}</td><td style="${cell}">${r.s ? '✓' : ''}</td><td style="${cell};text-align:right;width:34%">${esc(r.n)}</td></tr>`).join('')}</tbody>
    <tfoot><tr style="background:#eee;font-weight:800"><td colspan="4" style="${cell};text-align:right">סה״כ שעות בחודש</td><td style="${cell}">${esc(D.total)}</td><td colspan="2" style="${cell}">${esc(D.days)}</td></tr></tfoot></table>
    <div style="display:flex;gap:30px;margin-top:16px;align-items:flex-end"><div style="flex:1">מנהל/ת המוסד: <b>${esc(D.mgr)}</b></div>
    <div style="flex:1">חתימה וחותמת:<div style="border-bottom:1px solid #000;height:64px"></div></div></div>
    ${D.notes ? `<div style="margin-top:12px;white-space:pre-wrap">הערות: ${esc(D.notes)}</div>` : ''}`;
    if (sig && /^data:image\/png;base64,/.test(sig)) { const im = new Image(); im.style.height = '62px'; im.src = sig; pv.querySelector('div[style*="height:64px"]').appendChild(im); await im.decode().catch(() => {}); }
    document.body.appendChild(pv);
    await Promise.all([...pv.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
    try {
      const c = await html2canvas(pv, { scale: 2, backgroundColor: '#fff' });
      const doc = new jspdf.jsPDF({ unit: 'mm', format: 'a4' });
      const W = 210, H = 297, h = c.height * W / c.width, fit = h > H ? H / h : 1;
      doc.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', (W - W * fit) / 2, 0, W * fit, h * fit);
      doc.save(fname(D, 'pdf'));
    } finally { pv.remove(); }
  }

  function sheet(D) {
    const A = [['דו״ח שעות חודשי'], ['לחודש', D.mon + ' ' + D.year], ['שם העובד/ת', D.name, '', 'ת.ז.', D.tz], ['שם המוסד', D.inst, '', 'שם הקבלן המבצע', D.contr], [],
      ['תאריך', 'יום', 'משעה', 'עד שעה', 'סה״כ שעות', 'חתימה', 'הערות']];
    const first = A.length + 1;
    let tot = 0;
    D.rows.forEach(r => { const m = mins(r.f, r.t); tot += m || 0; A.push([+r.d, r.w, r.f, r.t, m ? +(m / 60).toFixed(2) : '', r.s ? '✓' : '', r.n]); });
    const last = A.length;
    A.push(['סה״כ שעות בחודש', '', '', '', null, D.days, '']);
    A.push([], ['מנהל/ת המוסד', D.mgr, '', 'חתימה וחותמת'], ['הערות', D.notes]);
    const ws = XLSX.utils.aoa_to_sheet(A);
    ws['E' + (last + 1)] = { t: 'n', f: `SUM(E${first}:E${last})`, v: +(tot / 60).toFixed(2) };
    ws['!cols'] = [{ wch: 16 }, { wch: 14 }, { wch: 9 }, { wch: 16 }, { wch: 12 }, { wch: 9 }, { wch: 36 }];
    ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 6 } }, { s: { r: last, c: 0 }, e: { r: last, c: 3 } }];
    return ws;
  }
  function xls(D) {
    if (!window.XLSX) throw new Error('ספריית ה-Excel לא נטענה — בדקו חיבור לאינטרנט');
    const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
    XLSX.utils.book_append_sheet(wb, sheet(D), 'דוח שעות');
    XLSX.writeFile(wb, fname(D, 'xlsx'));
  }
  window.HoursExport = { pdf, xls, sheet, esc, mins, fmt };
})();
