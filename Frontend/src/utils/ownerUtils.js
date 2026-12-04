const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const cx = (...values) => values.filter(Boolean).join(' ');

/** The hourly slots shown per day in the weekly calendar (en dash, as in the design). */
export const SLOTS = ['5:00–6:00 PM', '6:00–7:00 PM', '7:00–8:00 PM', '8:00–9:00 PM', '9:00–10:00 PM'];

export const egp = (n) => `EGP ${Number(n).toLocaleString('en-US')}`;

/** '2026-10-18' -> '18 Oct' */
export function dayLabel(iso) {
  const [, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

/** Builds Mon..Sun for the week that starts on `startIso` (a Monday). */
export function buildWeek(startIso) {
  const [y, m, d] = startIso.split('-').map(Number);
  return Array.from({ length: 7 }, (_, i) => {
    const dt = new Date(Date.UTC(y, m - 1, d + i));
    const dow = DOW[dt.getUTCDay()];
    const date = dt.getUTCDate();
    return { key: `${dow} ${date}`, dow, date, month: MONTHS[dt.getUTCMonth()] };
  });
}

export const todayLong = () =>
  new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

/** Downloads rows (array of arrays) as a CSV file. */
export function downloadCsv(filename, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = rows.map((r) => r.map(esc).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
