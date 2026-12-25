import { expect, test } from 'vitest';
import type { ArrayRow, GraphRow } from './core/types';
import choices from './subsets';
import binary from './subsets-binary';

const row = (frame: { view: { rows: unknown[] } }) =>
  (frame.view.rows[1] as ArrayRow).cells.flatMap((cell) => (cell ? [cell.text] : []));

test('lấy hay không lấy: đủ 2 mũ n lá', () => {
  const last = choices.frames({ items: 'a b c' }).at(-1)!;
  expect([...row(last)].sort()).toEqual(['abc', 'ab', 'ac', 'a', 'bc', 'b', 'c', '{ }'].sort());
  expect((last.view.rows[0] as GraphRow).nodes).toHaveLength(15);
  expect(choices.frames({ items: 'a a' }).at(-1)!.vars!['Lá trùng']).toBe(1);
});

test('chuỗi nhị phân', () => {
  expect(row(binary.frames({ n: '3' }).at(-1)!)).toEqual(['000', '001', '010', '011', '100', '101', '110', '111']);
  expect(row(binary.frames({ n: '1' }).at(-1)!)).toEqual(['0', '1']);
  expect(() => binary.frames({ n: '4' })).toThrow('n');
});
