import { expect, test } from 'vitest';
import board from './dijkstra';
import effort from './dijkstra-effort';

test('chốt đúng khoảng cách, bỏ qua bản cũ', () => {
  const run = (links: string) => board.frames({ links });
  const frames = run('0-1:4, 0-2:1, 2-1:2, 1-3:5, 2-3:8, 3-4:3');
  expect(frames.at(-1)!.vars!['Khoảng cách']).toBe('0, 3, 1, 8, 11');
  expect(frames.some(({ note }) => note.includes('bản cũ'))).toBe(true);
  expect(run('0-1:2, 0-2:4, 2-1:-3').at(-1)!.note).toContain('sai');
  expect(run('0-1:2, 2-3:1').at(-1)!.vars!['Khoảng cách']).toBe('0, 2, ∞, ∞');
});

test('đường ít sức nhất', () => {
  const run = (heights: string) => effort.frames({ heights }).at(-1)!.vars!['Trả về'];
  expect(run('122 382 535')).toBe(2);
  expect(run('5')).toBe(0);
  expect(run('19 11')).toBe(0);
});
