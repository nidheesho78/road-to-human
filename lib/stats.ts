import { HABITS, HabitId, TrackerData } from "./habits";
import { elapsed, todayKey } from "./dates";
export const score = (data: TrackerData, day: string) =>
  HABITS.filter((h) => data[day]?.habits[h.id] === "done").length;
export function habitStats(data: TrackerData, id: HabitId) {
  let run = 0, best = 0, done = 0;
  for (const day of elapsed()) {
    const s = data[day]?.habits[id];
    if (s === "done") { done++; run++; best = Math.max(best, run); }
    else if (s === "missed" || day !== todayKey()) run = 0;
  }
  const n = elapsed().length;
  return { streak: run, best, done, percent: n ? Math.round((done / n) * 100) : 0 };
}
