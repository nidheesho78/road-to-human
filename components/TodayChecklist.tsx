"use client";
import { HABITS } from "@/lib/habits";
import { todayKey } from "@/lib/dates";
import type { Tracker } from "@/hooks/useTracker";

export default function TodayChecklist({ day, tracker }: { day: string; tracker: Tracker }) {
  const log = tracker.data[day];
  const locked = day > todayKey();

  return (
    <div className="space-y-2.5">
      {locked && <p className="text-sm text-orange-200">This day has not started yet.</p>}
      {HABITS.map((h) => {
        const s = log?.habits[h.id];
        return (
          <button key={h.id} disabled={locked} onClick={() => tracker.cycle(day, h.id)}
            className="glass flex min-h-16 w-full items-center gap-4 rounded-2xl px-4 text-left transition active:scale-[.98] disabled:opacity-50"
            style={s === "done" ? { background: `${h.color}33`, borderColor: h.color } : undefined}>
            <span className="grid h-9 w-9 place-items-center rounded-full border-2 text-lg font-bold"
              style={{ borderColor: s === "missed" ? "#f87171" : h.color, background: s === "done" ? h.color : "transparent", color: s === "done" ? "#0b0a1f" : "#f87171" }}>
              {s === "done" ? "✓" : s === "missed" ? "✕" : ""}
            </span>
            <span className="flex-1 font-semibold">{h.name}</span>
            <span className="text-xs text-white/50">{s ?? "Tap to mark"}</span>
          </button>
        );
      })}
      <div className="flex gap-2 pt-2">
        {(["morning", "evening"] as const).map((slot) => (
          <button key={slot} disabled={locked} aria-pressed={log?.exerciseSlot === slot}
            onClick={() => tracker.update(day, (l) => ({ ...l, exerciseSlot: slot }))}
            className="glass min-h-12 flex-1 rounded-full text-sm aria-pressed:!bg-green-400 aria-pressed:text-indigo-950">
            Trained in the {slot}
          </button>
        ))}
      </div>
      <textarea disabled={locked} aria-label="Note" placeholder="Note for this day" rows={3}
        value={log?.note ?? ""}
        onChange={(e) => tracker.update(day, (l) => ({ ...l, note: e.target.value }))}
        className="glass w-full rounded-2xl p-4 text-sm placeholder:text-white/40" />
    </div>
  );
}