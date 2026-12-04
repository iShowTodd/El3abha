// Small helpers used by the admin and owner dashboards.

// Any date from the database -> "2026-12-03"
function toDay(value) {
  if (typeof value === "string") return value.slice(0, 10);
  return value.toISOString().slice(0, 10);
}

// Today as "2026-12-03"
function today() {
  return new Date().toLocaleDateString("en-CA");
}

// "2026-12-03" -> "2026-12"
function monthOf(day) {
  return day.slice(0, 7);
}

// "2026-12" -> "2026-11"
function previousMonth(month) {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() - 1);
  return date.toISOString().slice(0, 7);
}

// "2026-12" -> "2026-12-31"
function lastDayOf(month) {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + 1); // first day of next month
  date.setUTCDate(0); // go back one day
  return date.toISOString().slice(0, 10);
}

// "2026-12-31" + 1 -> "2027-01-01"
function addDays(day, count) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

// 1100 -> 1284 is +16.7 %   (null when there is nothing to compare with)
function percentChange(now, before) {
  if (before === 0) return null;
  return Math.round(((now - before) / before) * 1000) / 10;
}

module.exports = {
  toDay,
  today,
  monthOf,
  previousMonth,
  lastDayOf,
  addDays,
  percentChange,
};
