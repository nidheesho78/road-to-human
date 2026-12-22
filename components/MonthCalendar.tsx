"use client";
import { eachDayOfInterval, endOfMonth, format, getDay, parseISO } from "date-fns";
import { HABITS, Habit, TrackerData } from "@/lib/habits";
import { DAYS, toKey, todayKey } from "@/lib/dates";
import { score } from "@/lib/stats";
export default function MonthCalendar({ data, habit, onPick }: { data: TrackerData; habit?: Habit; onPick: (d: string) => void }) {
  return (
    <div className="space-y-6">
      {["2026-12-01", "2027-01-01"].map((m) => {
        const first = parseISO(m);
        const days = eachDayOfInterval({ start: first, end: endOfMonth(first) }).map(toKey);
        return (
          <section key={m}>
            <h2 className="mb-2 font-semibold">{format(first, "MMMM yyyy")}</h2>
            <div className="grid grid-cols-7 gap-1 text-center text-sm">
              {"Mon Tue Wed Thu Fri Sat Sun".split(" ").map((w) => <span key={w} className="text-neutral-500">{w}</span>)}
              {Array.from({ length: (getDay(first) + 6) % 7 }, (_, i) => <span key={i} />)}
              {days.map((d) => {
                const active = DAYS.includes(d);
                const s = habit ? data[d]?.habits[habit.id] : undefined;
                const n = score(data, d);
                const bg = habit ? (s === "done" ? habit.color : undefined) : n ? `rgba(34,197,94,${n / HABITS.length})` : undefined;
                return (
                  <button key={d} disabled={!active} onClick={() => onPick(d)} style={{ background: bg }}
                    aria-label={`${d} ${habit ? s ?? "not marked" : `${n} of ${HABITS.length}`}`}
                    className={`aspect-square min-h-11 rounded-lg border disabled:opacity-20 ${d === todayKey() ? "border-white" : "border-neutral-800"}`}>
                    {Number(d.slice(8))}
                    <span className="block text-xs leading-none">{s === "missed" ? "✕" : s === "done" ? "✓" : !habit && n === HABITS.length ? "★" : ""}</span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
