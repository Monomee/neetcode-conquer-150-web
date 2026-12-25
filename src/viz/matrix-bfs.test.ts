import { expect, test } from 'vitest';
import type { GridRow } from './core/types';
import waves from './matrix-bfs';
import shortest from './matrix-bfs-shortest';

test('sóng từ nhiều nguồn: mỗi ô ghi khoảng cách tới nguồn gần nhất', () => {
  const frame = waves.show({ grid: '1000 0000 0001', round: '9' });
  const cells = (frame.view.rows[0] as GridRow).cells.map((row) => row.map((cell) => cell!.text).join(''));
  expect(cells).toEqual(['0122', '1221', '2210']);
  expect(frame.vars!['Số vòng để phủ hết']).toBe(2);
});

test('đường ngắn nhất', () => {
  const run = (grid: string) => shortest.frames({ grid }).at(-1)!.vars!['Trả về'];
  expect(run('000 110 000')).toBe(4);
  expect(run('0')).toBe(0);
  expect(run('01 10')).toBe(-1);
  expect(run('10 00')).toBe(-1);
});
