import { expect, test } from 'vitest';
import type { GraphRow } from './core/types';
import tree from './combinations';
import run from './combinations-run';

test('cắt nhánh bớt nút mà không mất kết quả', () => {
  for (let k = 1; k <= 4; k++) {
    const [full, cut] = ['0', '1'].map((prune) => tree.show({ k: String(k), prune }).vars!);
    expect(cut!['Kết quả']).toBe(full!['Kết quả']);
    expect(Number(cut!['Số nút phải ghé'])).toBeLessThanOrEqual(Number(full!['Số nút phải ghé']));
  }
  expect(tree.show({ k: '3', prune: '0' }).vars).toEqual({ 'Số nút phải ghé': 15, 'Kết quả': 4 });
  expect(tree.show({ k: '3', prune: '1' }).vars).toEqual({ 'Số nút phải ghé': 10, 'Kết quả': 4 });
});

test('chạy từng bước: số nút hiện ra đúng bằng cây đã cắt', () => {
  const last = run.frames({ n: '4', k: '2' }).at(-1)!;
  expect(last.vars!['Kết quả']).toBe('12 13 14 23 24 34');
  expect((last.view.rows[0] as GraphRow).nodes).toHaveLength(1 + 3 + 6);
  expect(() => run.frames({ n: '3', k: '4' })).toThrow('k');
});
