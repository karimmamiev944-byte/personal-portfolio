export function read(key, fallback, session = false) {
  try {
    const value = (session ? sessionStorage : localStorage).getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch { return fallback; }
}
export function save(key, value, session = false) {
  try { (session ? sessionStorage : localStorage).setItem(key, JSON.stringify(value)); } catch {}
}
export function remove(key, session = false) {
  try { (session ? sessionStorage : localStorage).removeItem(key); } catch {}
}
