"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { collection, doc, onSnapshot, setDoc } from "firebase/firestore";
import { subDays } from "date-fns";
import { auth, db } from "@/lib/firebase";
import { DayLog, HABITS, HabitId, Status, TrackerData } from "@/lib/habits";
import { todayKey, toKey } from "@/lib/dates";

type Tracker = {
  data: TrackerData;
  ready: boolean;
  cycle: (day: string, id: HabitId) => void;
  update: (day: string, patch: (log: DayLog) => DayLog) => void;
};
const Ctx = createContext<Tracker | null>(null);
export const useTrackerContext = () => useContext(Ctx)!;

// only today and yesterday can be marked
const open = (day: string) => day <= todayKey() && day >= toKey(subDays(new Date(), 1));

export default function TrackerProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [data, setData] = useState<TrackerData>({});
  const [ready, setReady] = useState(false);
  const [pick, setPick] = useState<{ day: string; id: HabitId; status?: Status } | null>(null);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  useEffect(() => {
    setData({});
    setReady(false);
    if (!user) return;
    return onSnapshot(
      collection(db, "users", user.uid, "days"),
      (snap) => {
        setData(Object.fromEntries(snap.docs.map((d) => [d.id, { habits: {}, ...d.data() } as DayLog])));
        setReady(true);
      },
      () => alert("Could not load your data. Check the Firestore rules."),
    );
  }, [user]);

  const write = (day: string, value: object) =>
    setDoc(doc(db, "users", user!.uid, "days", day), value, { merge: true })
      .catch(() => alert("Not saved. This entry may already be locked."));

  const cycle = (day: string, id: HabitId) => {
    if (data[day]?.habits[id]) return alert("Already saved. It cannot be changed.");
    if (!open(day)) return alert("Only today and yesterday can be marked.");
    setPick({ day, id });
  };

  const update = (day: string, patch: (log: DayLog) => DayLog) => {
    if (!open(day)) return;
    const old = data[day] ?? { habits: {} };
    const next = patch(old);
    if (next.exerciseSlot !== old.exerciseSlot) {
      if (old.exerciseSlot) return alert("Training time is already saved.");
      if (!confirm(`Save "${next.exerciseSlot}"? This cannot be changed.`)) return;
    }
    write(day, next);
  };

  if (user === undefined) return <p className="text-center">Loading…</p>;

  if (!user)
    return (
      <div className="glass mt-24 rounded-3xl p-8 text-center">
        <h1 className="text-4xl font-extrabold">Road to HUMAN</h1>
        <p className="mb-6 mt-2 text-white/60">32 days. Sign in to start.</p>
        <button className="min-h-12 w-full rounded-full bg-orange-300 font-semibold text-indigo-950"
          onClick={() => signInWithPopup(auth, new GoogleAuthProvider()).catch((e) => alert(e.code + "\n" + e.message))}>
          Continue with Google
        </button>
      </div>
    );

  const habit = HABITS.find((h) => h.id === pick?.id);
  const btn = "glass min-h-12 flex-1 rounded-full font-semibold";

  return (
    <Ctx.Provider value={{ data, ready, cycle, update }}>
      <div className="mb-4 flex items-center justify-between text-sm text-white/70">
        <span>Hi, {user.displayName}</span>
        <button onClick={() => signOut(auth)} className="min-h-11 px-2 underline">Sign out</button>
      </div>
      {children}
      {pick && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-black/80 p-4">
          <div role="dialog" aria-modal="true" className="glass w-full max-w-sm rounded-3xl p-6 text-center">
            <h2 className="text-xl font-bold">{habit?.name}</h2>
            <p className="my-4 text-sm text-white/70">
              {pick.status ? `Lock as ${pick.status.toUpperCase()} for ${pick.day}? You cannot change it later.` : "How did it go?"}
            </p>
            <div className="flex gap-2">
              {pick.status ? (
                <button className={btn} onClick={() => { write(pick.day, { habits: { [pick.id]: pick.status } }); setPick(null); }}>
                  Confirm
                </button>
              ) : (
                (["done", "missed"] as const).map((s) => (
                  <button key={s} className={btn} onClick={() => setPick({ ...pick, status: s })}>
                    {s === "done" ? "Done" : "Missed"}
                  </button>
                ))
              )}
              <button className={btn} onClick={() => setPick(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}