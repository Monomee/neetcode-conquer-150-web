import { expect, test } from 'vitest';
import type { GraphRow } from './core/types';
import basics from './binary-tree-basics';
import leaves from './binary-tree-basics-leaves';

const row = (frame: { view: { rows: unknown[] } }) => frame.view.rows[0] as GraphRow;

test('đọc mảng của đề: đúng nút, đúng cạnh', () => {
  const frame = basics.show({ tree: '1, 2, 3, null, 4', at: '0' });
  expect(row(frame).nodes.map(({ text }) => text).sort()).toEqual(['1', '2', '3', '4']);
  expect(row(frame).edges.map(({ from, to }) => `${from}>${to}`).sort()).toEqual(['node0>node1', 'node0>node2', 'node1>node4']);
  // con phải nằm bên phải cha
  const x = Object.fromEntries(row(frame).nodes.map((node) => [node.key, node.x]));
  expect(x.node4).toBeGreaterThan(x.node1!);
  expect(x.node1).toBeLessThan(x.node0!);
});

test('độ sâu, độ cao, cỡ cây con của từng nút', () => {
  const tree = '1, 2, 3, 4, 5, null, null, null, null, 6';
  const expected: Record<string, [number, number, number]> = {
    0: [0, 3, 6],
    1: [1, 2, 4],
    2: [1, 0, 1],
    3: [2, 0, 1],
    4: [2, 1, 2],
    9: [3, 0, 1],
  };
  for (const [at, [depth, height, size]] of Object.entries(expected)) {
    const { vars, view } = basics.show({ tree, at });
    expect([vars!['Độ sâu'], vars!['Độ cao'], vars!['Số nút trong cây con']]).toEqual([depth, height, size]);
    expect((view.rows[0] as GraphRow).nodes.filter(({ mark }) => mark).length).toBe(size);
  }
  expect(basics.pick!({ tree, at: '0' }, 'node4')).toEqual({ tree, at: '4' });
});

test('đếm lá', () => {
  const cases: [string, number][] = [['', 0], ['1', 1], ['1, 2, 3', 2], ['1, 2, 3, null, 4', 2], ['1, null, 2, null, 3', 1], ['1, 2, 3, 4, 5, 6, 7', 4]];
  for (const [tree, count] of cases) expect(leaves.frames({ tree }).at(-1)!.vars!['Trả về']).toBe(count);
});

test.each(['1, a', 'null, 1', '1, null, null, 4', '1 2 3 4 5 6 7 8 9', '1, 2, null, 3, null, 4, null, 5, null, 6'])('từ chối cây sai: %s', (tree) => {
  expect(() => leaves.frames({ tree })).toThrow();
});
