// "use client";
// import { useEffect, useState } from "react";
// import { DayLog, HabitId, TrackerData } from "@/lib/habits";
// import { load, save } from "@/lib/storage";
// export function useTracker() {
//   const [data, setData] = useState<TrackerData>({});
//   const [ready, setReady] = useState(false);
//   useEffect(() => { setData(load()); setReady(true); }, []);
//   const replace = (next: TrackerData) => { setData(next); save(next); };
//   const update = (day: string, patch: (log: DayLog) => DayLog) =>
//     replace({ ...data, [day]: patch(data[day] ?? { habits: {} }) });
//   const cycle = (day: string, id: HabitId) =>
//     update(day, (log) => {
//       const habits = { ...log.habits };
//       if (!habits[id]) habits[id] = "done";
//       else if (habits[id] === "done") habits[id] = "missed";
//       else delete habits[id];
//       return { ...log, habits };
//     });
//   return { data, ready, update, cycle, replace };
// }
// export type Tracker = ReturnType<typeof useTracker>;

"use client";
import { useTrackerContext } from "@/components/TrackerProvider";
export const useTracker = useTrackerContext;
export type Tracker = ReturnType<typeof useTracker>;