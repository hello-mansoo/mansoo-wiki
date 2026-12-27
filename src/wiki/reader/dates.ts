const two = (n: number) => String(n).padStart(2, '0');

/** 2026-12-27, where the reader is. */
export const dayOf = (at: Date) => `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`;
/** 2026-12-27 09:05, where the reader is. */
export const minuteOf = (at: Date) => `${dayOf(at)} ${two(at.getHours())}:${two(at.getMinutes())}`;
/** How many times the date changed in between: from 23:00 to 01:00 is one day. */
export const daysBetween = (from: Date, to: Date) => Math.round((Date.parse(dayOf(to)) - Date.parse(dayOf(from))) / 86_400_000);
