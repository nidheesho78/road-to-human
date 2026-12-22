"use client";
import { format, parseISO } from "date-fns";
import { elapsed } from "@/lib/dates";
import { HABITS, TrackerData } from "@/lib/habits";
import { score } from "@/lib/stats";

export default function DayHistory({ data }: { data: TrackerData }) {
  const days = [...elapsed()].reverse();

  return (
    <section className="mt-8 text-left">
      <h2 className="mb-3 text-lg font-bold">History</h2>
      {days.length === 0 && <p className="text-sm text-white/60">Your days will appear here from 23 December.</p>}
      <div className="space-y-2">
        {days.map((day) => (
          <details key={day} className="glass rounded-2xl px-4">
            <summary className="flex min-h-12 cursor-pointer items-center justify-between">
              <span>{format(parseISO(day), "EEE, d MMM")}</span>
              <span className="font-bold">{score(data, day)}/{HABITS.length}</span>
            </summary>
            <ul className="space-y-1 pb-3 text-sm">
              {HABITS.map((h) => {
                const s = data[day]?.habits[h.id];
                return (
                  <li key={h.id} className="flex justify-between">
                    <span>{h.name}</span>
                    <span className={s === "done" ? "text-green-400" : s === "missed" ? "text-red-400" : "text-white/40"}>
                      {s ?? "not marked"}
                    </span>
                  </li>
                );
              })}
              {data[day]?.exerciseSlot && <li className="text-white/60">Trained in the {data[day].exerciseSlot}</li>}
              {data[day]?.note && <li className="break-words text-white/60">Note: {data[day].note}</li>}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}