"use client";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useTracker } from "@/hooks/useTracker";
import { elapsed } from "@/lib/dates";
import { HABITS } from "@/lib/habits";
import { habitStats, score } from "@/lib/stats";
import DayHistory from "@/components/DayHistory";

export default function Profile() {
  const { data, ready } = useTracker();
  const user = auth.currentUser;
  if (!ready || !user) return <p>Loading…</p>;

  const name = user.displayName || user.email || "User";
  const days = elapsed();
  const stats = [
    ["Habits done", days.reduce((sum, d) => sum + score(data, d), 0)],
    ["Perfect days", days.filter((d) => score(data, d) === HABITS.length).length],
    ["Best streak", Math.max(...HABITS.map((h) => habitStats(data, h.id).best))],
  ];

  return (
    <div className="mx-auto max-w-lg text-center">
      <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-orange-300 to-fuchsia-500 text-5xl font-extrabold text-indigo-950">
        {name.charAt(0).toUpperCase()}
      </div>
      <h1 className="mt-4 break-words text-2xl font-bold">{name}</h1>
      <p className="break-all text-sm text-white/60">{user.email}</p>
      <div className="mt-6 grid grid-cols-3 gap-2">
        {stats.map(([label, value]) => (
          <div key={label} className="glass rounded-2xl p-3">
            <p className="text-3xl font-extrabold">{value}</p>
            <p className="text-xs text-white/60">{label}</p>
          </div>
        ))}
      </div>
      <DayHistory data={data} />
      <button onClick={() => signOut(auth)} className="glass mt-6 min-h-12 w-full rounded-full font-semibold">
        Sign out
      </button>
    </div>
  );
}