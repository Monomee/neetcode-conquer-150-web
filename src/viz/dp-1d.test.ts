import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import tree from './dp-1d';
import split from './dp-1d-break';

test('ghi nhớ thì mỗi giá trị chỉ tính một lần', () => {
  const calls = (n: string, memo: string) => tree.show({ n, memo, focus: '2' }).vars!['Số lời gọi'];
  expect(calls('5', '0')).toBe(15);
  expect(calls('5', '1')).toBe(9);
  expect(tree.show({ n: '5', memo: '0', focus: '2' }).note).toContain('3 lần');
  expect(tree.pick!({ n: '5', memo: '0', focus: '2' }, 'call0')).toMatchObject({ focus: '5' });
});

test('tách số', () => {
  const run = (n: string) => split.frames({ n }).at(-1)!;
  expect(run('8').vars!['Trả về']).toBe(18);
  expect((run('8').view.rows[0] as ArrayRow).cells.map((cell) => Number(cell!.text))).toEqual([0, 0, 1, 2, 4, 6, 9, 12, 18]);
  expect(run('2').vars!['Trả về']).toBe(1);
  expect(() => run('1')).toThrow();
});
