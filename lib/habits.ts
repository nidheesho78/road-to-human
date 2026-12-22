export const HABITS = [
  { id: "no-fap", name: "No masturbation", color: "#8B5CF6" },
  { id: "no-junk", name: "No junk food", color: "#F97316" },
  { id: "no-gaming", name: "No gaming after 11 PM", color: "#3B82F6" },
  { id: "early-rise", name: "Up by 6:30 AM", color: "#EAB308" },
  { id: "protein", name: "120 g protein", color: "#EF4444" },
  { id: "water", name: "4 L water", color: "#06B6D4" },
  { id: "exercise", name: "Exercise", color: "#22C55E" },
] as const;
export type Habit = (typeof HABITS)[number];
export type HabitId = Habit["id"];
export type Status = "done" | "missed";
export interface DayLog {
  habits: Partial<Record<HabitId, Status>>;
  exerciseSlot?: "morning" | "evening";
  note?: string;
}
export type TrackerData = Record<string, DayLog>;
export const START = "2026-12-23";
export const END = "2027-01-23";
export const STORAGE_KEY = "road-to-human:v1";
