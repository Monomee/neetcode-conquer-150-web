import { expect, test } from 'vitest';
import board from './palindromes';
import expand from './palindromes-expand';

test('nở từ mọi tâm', () => {
  const longest = (s: string, center: number) => board.show({ s, center: String(center) }).vars!['Đoạn đối xứng'];
  expect(longest('racecar', 6)).toBe('racecar');
  expect(longest('abba', 3)).toBe('abba');
  expect(longest('abba', 2)).toBe('b');
  expect(longest('ab', 1)).toBe('rỗng');
  expect(board.pick!({ s: 'abc', center: '0' }, 'c2')).toMatchObject({ center: '4' });
});

test('từng bước', () => {
  const run = (s: string, l: string, r: string) => expand.frames({ s, l, r }).at(-1)!.vars!['Trả về'];
  expect(run('xabbay', '2', '3')).toBe(4);
  expect(run('xabbay', '1', '2')).toBe(0);
  expect(run('aba', '1', '1')).toBe(3);
  expect(() => run('aba', '0', '2')).toThrow();
});
