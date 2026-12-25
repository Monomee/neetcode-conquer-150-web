import { expect, test } from 'vitest';
import type { GridRow } from './core/types';
import rounds from './bellman-ford';
import run from './bellman-ford-run';

const LINKS = '0-1:6, 0-2:5, 2-1:-2, 1-3:1, 3-4:2';

test('bản sao thì vòng i chỉ thấy đường tối đa i cạnh', () => {
  const row = (copy: string, round: string) =>
    (rounds.show({ links: LINKS, copy, round }).view.rows[1] as GridRow).cells[Number(round)]!.map((cell) => cell!.text).join(' ');
  expect(row('1', '1')).toBe('0 6 5 ∞ ∞');
  expect(row('1', '3')).toBe('0 3 5 4 9');
  expect(row('1', '4')).toBe('0 3 5 4 6');
  expect(row('0', '1')).toBe('0 3 5 4 6');
});

test('chu trình âm', () => {
  expect(run.frames({ links: LINKS }).at(-1)!.vars!['Trả về']).toBe('0, 3, 5, 4, 6');
  expect(run.frames({ links: '0-1:1, 1-2:-3, 2-1:1' }).at(-1)!.vars!['Trả về']).toBe('null');
});
