"use client";
import Link from "next/link";
import { useState } from "react";
import DayDrawer from "@/components/DayDrawer";
import MonthCalendar from "@/components/MonthCalendar";
import { useTracker } from "@/hooks/useTracker";
import { HABITS } from "@/lib/habits";
export default function CalendarPage() {
  const tracker = useTracker();
  const [day, setDay] = useState<string | null>(null);
  if (!tracker.ready) return <p>Loading…</p>;
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {HABITS.map((h) => (
          <Link key={h.id} href={`/habit/${h.id}`} className="rounded-full border px-3 py-2 text-sm" style={{ borderColor: h.color }}>{h.name}</Link>
        ))}
      </div>
      <MonthCalendar data={tracker.data} onPick={setDay} />
      {day && <DayDrawer day={day} tracker={tracker} onClose={() => setDay(null)} />}
    </>
  );
}
