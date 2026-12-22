"use client";
import { format, parseISO } from "date-fns";
import TodayChecklist from "./TodayChecklist";
import type { Tracker } from "@/hooks/useTracker";
export default function DayDrawer({ day, tracker, onClose }: { day: string; tracker: Tracker; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/70" onClick={onClose}>
      <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-t-2xl bg-neutral-950 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{format(parseISO(day), "EEEE, d MMMM")}</h2>
          <button onClick={onClose} className="min-h-11 px-3">Close</button>
        </div>
        <TodayChecklist day={day} tracker={tracker} />
      </div>
    </div>
  );
}
