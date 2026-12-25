import { expect, test } from 'vitest';
import board from './interval-dp';
import run from './interval-dp-run';

test('nhân dãy ma trận', () => {
  const sizes = '2, 9, 1, 8, 3';
  expect(board.show({ sizes, focus: '0-2' }).vars).toMatchObject({ 'dp[0, 2]': 34 });
  expect(run.frames({ sizes }).at(-1)!.vars!['Trả về']).toBe(board.show({ sizes, focus: '0-3' }).vars!['Đáp án']);
  expect(run.frames({ sizes }).at(-1)!.vars!['Trả về']).toBe(18 + 24 + 6);
  expect(() => run.frames({ sizes: '3' })).toThrow();
});
