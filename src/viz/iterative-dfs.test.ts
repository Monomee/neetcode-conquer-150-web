import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import inorder from './iterative-dfs';
import preorder from './iterative-dfs-preorder';

const row = (frame: { view: { rows: unknown[] } }, at: number) =>
  (frame.view.rows[at] as ArrayRow).cells.flatMap((cell) => (cell ? [cell.text] : []));

test('duyệt giữa: đúng thứ tự, stack tự giữ nằm gọn trong call stack', () => {
  const frames = inorder.frames({ tree: '4, 2, 6, 1, 3, 5, 7' });
  expect(frames.at(-1)!.vars!['Đã ghi']).toBe('1, 2, 3, 4, 5, 6, 7');
  for (const frame of frames) for (const text of row(frame, 2)) expect(row(frame, 1)).toContain(text);
  expect(inorder.frames({ tree: '1, null, 2, 3' }).at(-1)!.vars!['Đã ghi']).toBe('1, 3, 2');
});

test('duyệt trước', () => {
  expect(preorder.frames({ tree: '4, 2, 6, 1, 3, 5, 7' }).at(-1)!.vars!['Đã ghi']).toBe('4, 2, 1, 3, 6, 5, 7');
  expect(preorder.frames({ tree: '' }).at(-1)!.vars!['Đã ghi']).toBe('chưa có');
});
