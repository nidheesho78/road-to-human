"use client";
import TodayChecklist from "@/components/TodayChecklist";
import { useTracker } from "@/hooks/useTracker";
import { DAYS, todayKey } from "@/lib/dates";
import { HABITS, END, START } from "@/lib/habits";
import { score } from "@/lib/stats";

export default function Home() {
  const tracker = useTracker();
  if (!tracker.ready) return <p>Loading…</p>;

  const today = todayKey();
  const day = today < START ? START : today > END ? END : today;
  const n = score(tracker.data, day);

  return (
    <>
      <header className="glass mb-5 rounded-3xl p-5">
        <h1 className="text-lg font-semibold text-orange-200">Road to HUMAN</h1>
        <div className="mt-3 flex items-end justify-between">
          <p className="text-7xl font-extrabold leading-none tracking-tight">
            Day {DAYS.indexOf(day) + 1}
            <span className="text-2xl text-white/40"> / {DAYS.length}</span>
          </p>
          <p className="text-right text-sm text-white/60">
            <span className="block text-3xl font-bold text-white">{n}/{HABITS.length}</span>
            done
          </p>
        </div>
        <div className="mt-5 flex h-10 items-end gap-[3px]" role="img" aria-label="Daily progress across the program">
          {DAYS.map((d) => {
            const s = score(tracker.data, d);
            return (
              <span key={d} title={`${d}: ${s}/${HABITS.length}`}
                className={`flex-1 rounded-full ${s ? "bg-gradient-to-t from-orange-500 to-amber-200" : "bg-white/15"} ${d === day ? "ring-1 ring-white" : ""}`}
                style={{ height: `${25 + (s / HABITS.length) * 75}%` }} />
            );
          })}
        </div>
      </header>
      <TodayChecklist day={day} tracker={tracker} />
    </>
  );
}