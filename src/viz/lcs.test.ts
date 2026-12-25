import { expect, test } from 'vitest';
import board from './lcs';
import run from './lcs-delete';

test('truy vết ra dãy con chung', () => {
  const vars = (s: string, t: string, focus: string) => board.show({ s, t, focus }).vars!;
  expect(vars('abcde', 'ace', '5-3')).toMatchObject({ 'Dài nhất': 3, 'Truy vết được': 'ace' });
  expect(vars('abcde', 'ace', '2-3')).toMatchObject({ 'Dài nhất': 1, 'Truy vết được': 'a' });
  expect(vars('abc', 'xyz', '3-3')).toMatchObject({ 'Dài nhất': 0, 'Truy vết được': 'rỗng' });
});

test('số ký tự phải xóa', () => {
  const last = (s: string, t: string) => run.frames({ s, t }).at(-1)!.vars!['Trả về'];
  expect(last('sea', 'eat')).toBe(2);
  expect(last('ab', 'cd')).toBe(4);
  expect(last('mèo', 'mèo')).toBe(0);
});
