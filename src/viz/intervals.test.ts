import { expect, test } from 'vitest';
import board from './intervals';
import intersect from './intervals-intersect';
import sweep from './intervals-sweep';

test('điều kiện giao nhau', () => {
  const meet = (s: string, e: string) => board.show({ s, e }).vars!['Giao nhau'];
  expect(meet('5', '9')).toBe('có');
  expect(meet('8', '10')).toBe('không');
  expect(meet('4', '5')).toBe('có');
  expect(meet('0', '11')).toBe('có');
  expect(meet('0', '2')).toBe('không');
});

test('quét', () => {
  const open = (t: string) => sweep.show({ spans: '0-4, 2-7, 3-5, 8-10', t }).vars!;
  expect(open('3')).toMatchObject({ 'Đang mở': 3 });
  expect(open('4')).toMatchObject({ 'Đang mở': 2, 'Nhiều nhất tới giờ': 3 });
  expect(open('7')).toMatchObject({ 'Đang mở': 0 });
});

test('giao của hai lịch', () => {
  const run = (a: string, b: string) => intersect.frames({ a, b }).at(-1)!.vars!['Trả về'];
  expect(run('0-2, 5-10', '1-5, 8-12')).toBe('1-2, 8-10');
  expect(run('0-3', '3-6')).toBe('rỗng');
  expect(() => run('4-2', '1-3')).toThrow();
  expect(() => run('0-5, 3-6', '1-3')).toThrow();
});
