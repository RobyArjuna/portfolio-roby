// Portfolio data API (Laravel on the OCI server; data migrated from Supabase).
const API_URL = process.env.REACT_APP_API_URL || 'https://api.robyarjuna.my.id';

export async function getJson(path) {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`GET ${path} failed: HTTP ${res.status}`);
  return res.json();
}
