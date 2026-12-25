import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import maze from './tree-maze';
import paths from './tree-maze-paths';

const cells = (frame: { view: { rows: unknown[] } }) =>
  (frame.view.rows[1] as ArrayRow).cells.flatMap((cell) => (cell ? [cell.text] : []));

test('mê cung: đường cuối cùng tới được lá, ngõ cụt thì bị gỡ', () => {
  const frames = maze.frames({ tree: '4, 0, 1, null, 7, 2, 0' });
  expect(cells(frames.at(-1)!)).toEqual(['4', '1', '2']);
  expect(frames.at(-1)!.vars!['Trả về']).toBe('true');
  const blocked = maze.frames({ tree: '1, 2, 3, 0, 0, 0, 0' }).at(-1)!;
  expect(cells(blocked)).toEqual([]);
  expect(blocked.vars!['Trả về']).toBe('false');
});

test('mọi đường có tổng bằng target', () => {
  const last = paths.frames({ tree: '5, 4, 8, 11, null, 13, 4', target: '26' }).at(-1)!;
  expect(last.vars!['Kết quả']).toBe('[5, 8, 13]');
  expect(cells(last)).toEqual([]);
  expect(paths.frames({ tree: '1, 2, 2', target: '3' }).at(-1)!.vars!['Kết quả']).toBe('[1, 2] [1, 2]');
  expect(paths.frames({ tree: '', target: '0' }).at(-1)!.vars!['Kết quả']).toBe('chưa có');
});
