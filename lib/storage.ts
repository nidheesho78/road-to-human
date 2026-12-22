import { STORAGE_KEY, TrackerData } from "./habits";
export function isData(v: unknown): v is TrackerData {
  const obj = (x: unknown) => !!x && typeof x === "object" && !Array.isArray(x);
  return obj(v) && Object.values(v as object).every((d) => obj(d) && obj(d.habits));
}
export function load(): TrackerData {
  try {
    const v = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return isData(v) ? v : {};
  } catch { return {}; }
}
export function save(data: TrackerData) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
  catch { alert("Could not save. Check your browser storage settings."); }
}
