import { expect, test } from 'vitest';
import type { GraphRow } from './core/types';
import tree from './permutations';
import seats from './permutations-seats';

test('cây hoán vị: n! lá', () => {
  const last = tree.frames({ items: 'A B C' }).at(-1)!;
  expect(last.vars!['Kết quả']).toBe('ABC ACB BAC BCA CAB CBA');
  expect((last.view.rows[0] as GraphRow).nodes).toHaveLength(1 + 3 + 6 + 6);
});

test('xếp ghế có điều kiện cấm', () => {
  const run = (people: string, apart: string) => seats.frames({ people, apart }).at(-1)!.vars!['Kết quả'];
  expect(run('A B C', 'A B')).toBe('ACB BCA');
  expect(run('A B', 'A B')).toBe('chưa có');
  expect(() => run('A B C', 'A X')).toThrow('hai người');
});
