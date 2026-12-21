export async function loadData(name) {
  const response = await fetch(new URL("../data/" + name + ".json", import.meta.url));
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}
export function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
