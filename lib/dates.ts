import { eachDayOfInterval, format, parseISO } from "date-fns";
import { START, END } from "./habits";
export const toKey = (d: Date) => format(d, "yyyy-MM-dd");
export const DAYS = eachDayOfInterval({ start: parseISO(START), end: parseISO(END) }).map(toKey);
export const todayKey = () => toKey(new Date());
export const elapsed = () => DAYS.filter((d) => d <= todayKey());
