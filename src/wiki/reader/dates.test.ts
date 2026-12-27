import { expect, it } from 'vitest';
import { daysBetween, minuteOf } from './dates';

it('counts dates, not hours', () => {
  const at = (day: number, hour: number) => new Date(2026, 11, day, hour, 5);
  expect(minuteOf(at(3, 9))).toBe('2026-12-03 09:05');
  expect(daysBetween(at(3, 23), at(4, 1))).toBe(1);
  expect(daysBetween(at(3, 1), at(3, 23))).toBe(0);
  expect(daysBetween(new Date(2026, 1, 27), new Date(2026, 2, 2))).toBe(3);
});
