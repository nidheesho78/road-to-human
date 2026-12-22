// "use client";
// import { useTracker } from "@/hooks/useTracker";
// import { elapsed } from "@/lib/dates";
// import { HABITS } from "@/lib/habits";
// import { habitStats, score } from "@/lib/stats";
// import { isData } from "@/lib/storage";
// export default function Stats() {
//   const { data, ready, replace } = useTracker();
//   if (!ready) return <p>Loading…</p>;
//   const exportData = () => {
//     const a = document.createElement("a");
//     a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
//     a.download = "road-to-human-backup.json";
//     a.click();
//   };
//   const importData = async (file?: File) => {
//     if (!file) return;
//     try {
//       const v: unknown = JSON.parse(await file.text());
//       if (!isData(v)) throw new Error();
//       if (confirm("Replace your current data with this backup?")) replace(v);
//     } catch { alert("That file is not a Road to HUMAN backup."); }
//   };
//   const btn = "min-h-11 rounded-lg border border-neutral-700 px-4 py-2";
//   return (
//     <>
//       <p className="mb-4 text-2xl font-bold">Perfect days: {elapsed().filter((d) => score(data, d) === HABITS.length).length}</p>
//       {HABITS.map((h) => {
//         const s = habitStats(data, h.id);
//         return (
//           <div key={h.id} className="mb-4">
//             <div className="flex justify-between text-sm"><span>{h.name}</span><span>{s.percent}%, best {s.best}</span></div>
//             <div className="mt-1 h-2 rounded bg-neutral-800"><div className="h-2 rounded" style={{ width: `${s.percent}%`, background: h.color }} /></div>
//           </div>
//         );
//       })}
//       <div className="mt-8 flex flex-wrap gap-2">
//         <button className={btn} onClick={exportData}>Export</button>
//         <label className={btn}>Import<input type="file" accept=".json" className="sr-only" onChange={(e) => importData(e.target.files?.[0])} /></label>
//         <button className={btn} onClick={() => confirm("Delete all your marks?") && replace({})}>Reset</button>
//       </div>
//     </>
//   );
// }

"use client";
import { useTracker } from "@/hooks/useTracker";
import { elapsed } from "@/lib/dates";
import { HABITS } from "@/lib/habits";
import { habitStats, score } from "@/lib/stats";

export default function Stats() {
  const { data, ready } = useTracker();
  if (!ready) return <p>Loading…</p>;
  return (
    <>
      <p className="mb-4 text-2xl font-bold">
        Perfect days: {elapsed().filter((d) => score(data, d) === HABITS.length).length}
      </p>
      {HABITS.map((h) => {
        const s = habitStats(data, h.id);
        return (
          <div key={h.id} className="glass mb-3 rounded-2xl p-4">
            <div className="flex justify-between text-sm"><span>{h.name}</span><span>{s.percent}%, best {s.best}</span></div>
            <div className="mt-2 h-2 rounded bg-white/10">
              <div className="h-2 rounded" style={{ width: `${s.percent}%`, background: h.color }} />
            </div>
          </div>
        );
      })}
    </>
  );
}