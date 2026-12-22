"use client";
import { useParams } from "next/navigation";
import MonthCalendar from "@/components/MonthCalendar";
import { useTracker } from "@/hooks/useTracker";
import { todayKey } from "@/lib/dates";
import { HABITS } from "@/lib/habits";
import { habitStats } from "@/lib/stats";
export default function HabitPage() {
  const { id } = useParams<{ id: string }>();
  const tracker = useTracker();
  const habit = HABITS.find((h) => h.id === id);
  if (!habit) return <p>Habit not found. Open Calendar and pick one.</p>;
  if (!tracker.ready) return <p>Loading…</p>;
  const s = habitStats(tracker.data, habit.id);
  return (
    <>
      <h1 className="text-2xl font-bold" style={{ color: habit.color }}>{habit.name}</h1>
      <p className="mb-6 mt-1 text-neutral-400">Streak {s.streak}, best {s.best}, success {s.percent}%</p>
      <MonthCalendar data={tracker.data} habit={habit} onPick={(d) => d <= todayKey() && tracker.cycle(d, habit.id)} />
    </>
  );
}
