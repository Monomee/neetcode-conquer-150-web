import { expect, test } from 'vitest';
import averages from './breadth-first-search';
import minDepth from './breadth-first-search-min';

test('trung bình từng tầng', () => {
  const run = (tree: string) => averages.frames({ tree }).at(-1)!.vars!['Trung bình'];
  expect(run('3, 9, 20, null, null, 15, 7')).toBe('3; 14,5; 11');
  expect(run('1')).toBe('1');
  expect(run('')).toBe('chưa có');
});

test('khung bao trong hàng đợi luôn đúng số nút còn lại của tầng', () => {
  const frames = averages.frames({ tree: '1, 2, 3, 4, 5, 6, 7' });
  const sizes = frames.filter(({ line }) => line === 'size').map(({ view }) => {
    const row = view.rows[1]!;
    return row.kind === 'array' && row.window ? row.window.to - row.window.from + 1 : 0;
  });
  expect(sizes).toEqual([1, 2, 4]);
});

test('độ sâu nhỏ nhất, dừng ngay khi gặp lá', () => {
  const run = (tree: string) => minDepth.frames({ tree }).at(-1)!.vars!;
  expect(run('3, 9, 20, null, null, 15, 7')).toMatchObject({ 'Trả về': 2, 'Đã ghé': 2 });
  expect(run('1, null, 2, null, 3')).toMatchObject({ 'Trả về': 3 });
  expect(run('')).toMatchObject({ 'Trả về': 0 });
});
