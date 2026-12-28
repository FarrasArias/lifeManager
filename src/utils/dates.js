// Today's date on this device, as YYYY-MM-DD. toISOString() gives the date in UTC, which in
// Vancouver is already "tomorrow" from 16:00 (17:00 in summer), so daily ticks seemed to vanish.
export function localDate(d = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
