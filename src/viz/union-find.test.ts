import { expect, test } from 'vitest';
import type { ArrayRow, GraphRow } from './core/types';
import board from './union-find';
import run from './union-find-run';

test('nối thì số nhóm giảm, nối trong cùng nhóm thì không', () => {
  const groups = (links: string) => board.show({ links, tricks: '2' }).vars!['Số nhóm'];
  expect(groups('')).toBe(7);
  expect(groups('0-1 2-3')).toBe(5);
  expect(groups('0-1 1-2 0-2')).toBe(5);
  const values = { links: '0-1', tricks: '2', from: '' };
  expect(board.pick!(board.pick!(values, 'v1')!, 'v4')).toMatchObject({ links: '0-1, 1-4', from: '' });
});

test('mỗi mẹo làm cây thấp thêm', () => {
  const height = (tricks: string) => {
    const frame = board.show({ links: '0-1 2-3 0-2 4-3', tricks, from: '' });
    return 1 + Math.max(...(frame.view.rows[1] as GraphRow).nodes.map(({ y }) => y));
  };
  expect(['0', '1', '2'].map(height)).toEqual([4, 3, 2]);
});

test('từng bước: cạnh thừa bị phát hiện', () => {
  const last = run.frames({ links: '0-1 2-3 1-2 0-3' }).at(-1)!;
  expect(last.vars!.Groups).toBe(1);
  expect(last.vars!['Cạnh tạo vòng']).toBe('0-3');
  expect((last.view.rows[1] as ArrayRow).cells).toHaveLength(4);
});
