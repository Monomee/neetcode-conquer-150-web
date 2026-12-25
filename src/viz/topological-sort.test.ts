import { expect, test } from 'vitest';
import kahn from './topological-sort';
import safe from './topological-sort-safe';

test('việc nào cũng đứng sau mọi việc phải xong trước nó', () => {
  const links = [['quần', 'giày'], ['tất', 'giày'], ['áo', 'vest'], ['quần', 'vest']];
  const order = String(kahn.frames({ links: links.map((link) => link.join('-')).join(' ') }).at(-1)!.vars!['Thứ tự']).split(', ');
  expect(order).toHaveLength(5);
  for (const [before, after] of links) expect(order.indexOf(before!)).toBeLessThan(order.indexOf(after!));
});

test('có vòng thì kẹt', () => {
  const last = kahn.frames({ links: 'a-b b-c c-b' }).at(-1)!;
  expect(last.vars!['Thứ tự']).toBe('a');
  expect(last.note).toContain('vòng');
});

test('đỉnh an toàn', () => {
  const run = (links: string) => safe.frames({ links }).at(-1)!.vars!['Trả về'];
  expect(run('0-1 1-2 2-1 0-3 3-4')).toBe('3, 4');
  expect(run('0-1 0-2 1-3 2-3')).toBe('0, 1, 2, 3');
  expect(run('0-1 1-0')).toBe('không có');
});
