# Road to HUMAN: Habit Tracker Build Spec

**Program:** 23 December 2026 to 23 January 2027 (32 days, both dates included)
**Goal:** A clean, professional web app where I manually mark what I completed each day.

## 1. Habits

| id | Habit | Done means | Calendar colour |
|---|---|---|---|
| `no-fap` | No masturbation | Stayed clean all day | `#8B5CF6` |
| `no-junk` | No junk food | No junk food all day | `#F97316` |
| `no-gaming` | No late-night gaming | No gaming after 11:00 PM | `#3B82F6` |
| `early-rise` | No late mornings | Up by 6:30 AM | `#EAB308` |
| `protein` | 120 g protein | Reached 120 g | `#EF4444` |
| `water` | 4 L water | Reached 4 litres | `#06B6D4` |
| `exercise` | Exercise | Trained, morning or evening | `#22C55E` |

## 2. Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- `date-fns` for dates, `lucide-react` for icons
- No backend: data is saved in `localStorage`

```bash
npx create-next-app@latest road-to-human --typescript --tailwind --app
cd road-to-human
npm i date-fns lucide-react
```

## 3. Pages

| Route | Content |
|---|---|
| `/` | Today's checklist, day X of 32, today's score, current streak |
| `/calendar` | Master calendar with a heatmap of all habits |
| `/habit/[id]` | One calendar per habit, with streak and success % |
| `/stats` | Completion per habit, best streak, perfect days, backup |

## 4. Structure

```
app/
  layout.tsx
  page.tsx
  calendar/page.tsx
  habit/[id]/page.tsx
  stats/page.tsx
components/
  TodayChecklist.tsx
  MonthCalendar.tsx
  DayDrawer.tsx
  ProgressRing.tsx
  StreakCard.tsx
  NavBar.tsx
lib/
  habits.ts
  dates.ts
  storage.ts
  stats.ts
hooks/
  useTracker.ts
```

## 5. Data model

```ts
// lib/habits.ts
export type HabitId =
  | "no-fap" | "no-junk" | "no-gaming" | "early-rise"
  | "protein" | "water" | "exercise";

export interface Habit {
  id: HabitId;
  name: string;
  color: string;
}

export type Status = "done" | "missed"; // no entry = not marked

export interface DayLog {
  habits: Partial<Record<HabitId, Status>>;
  exerciseSlot?: "morning" | "evening";
  note?: string;
}

export type TrackerData = Record<string, DayLog>; // key: "yyyy-MM-dd"

export const START = "2026-12-23";
export const END = "2027-01-23";
export const STORAGE_KEY = "road-to-human:v1";
```

## 6. Rules

**Marking**
- Tapping a habit cycles: not marked → done → missed → not marked.
- Today and past program days are editable. Future days are locked.
- Every change saves immediately.

**Scores**
- Day score = habits done ÷ 7.
- Perfect day = 7/7.
- Streak = consecutive `done` days. An unmarked today does not break it.
- Success % = done days ÷ days elapsed.

**Dates**
- Build keys with `format(date, "yyyy-MM-dd")`. Do not use `toISOString()`, which shifts the date in IST before 5:30 AM.
- Parse keys with `parseISO`.

**Next.js**
- Components that read `localStorage` need `"use client"`.
- Load data inside `useEffect` and show a skeleton until ready, to avoid hydration errors.

## 7. Calendar design

- Two month grids: December 2026 and January 2027, week starting Monday.
- Days outside the program are faded.
- Habit calendar: done = filled habit colour, missed = red cross, unmarked = outline.
- Master calendar: stronger shade for a higher day score, with a star on perfect days.
- Today has a ring. Tapping a day opens `DayDrawer` to mark habits and add a note.

## 8. Visual style

- Dark theme: background `#0A0A0A`, cards `#141414`, borders `#262626`
- Large day counter ("DAY 05 / 32") and a progress ring on the home page
- Mobile first, with bottom navigation on phones
- Tap targets at least 44 px, and icons as well as colour for status

## 9. Backup

- **Export:** download all data as a JSON file.
- **Import:** restore from that file after checking its shape.
- **Reset:** ask for confirmation first.

## 10. Build order

1. `habits.ts`, `dates.ts`, `storage.ts`, `useTracker.ts`
2. Today checklist
3. Month calendar and habit pages
4. Master calendar and day drawer
5. Stats and backup
6. Polish and deploy to Vercel

## 11. Done when

- [ ] All 7 habits can be marked manually
- [ ] Each habit has its own calendar
- [ ] Data survives a refresh
- [ ] Dates are correct from 23 Dec to 23 Jan
- [ ] Works well on a phone
