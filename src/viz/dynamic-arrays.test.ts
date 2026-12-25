import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import viz from './dynamic-arrays';

const OPS = ['add', 'insert', 'remove'];

function finalState(ops: string[]) {
  const { view, vars } = viz.frames(ops).at(-1)!;
  expect(view.rows).toHaveLength(1); // mảng cũ đã bị bỏ
  const { cells } = view.rows[0] as ArrayRow;
  return { items: cells.filter((cell) => cell).map((cell) => cell!.text), cells, vars: vars! };
}

test('khung cuối khớp một mảng JavaScript bình thường', () => {
  for (let round = 0; round < 200; round++) {
    const ops: string[] = [];
    const real: string[] = [];
    let next = 0;
    for (let i = 0; i < 25; i++) {
      const op = OPS[Math.floor(Math.random() * 3)]!;
      if (viz.blocked(ops, op)) continue;
      ops.push(op);
      if (op === 'remove') real.shift();
      else if (op === 'add') real.push(String(++next * 10));
      else real.unshift(String(++next * 10));
    }
    const { items, cells, vars } = finalState(ops);
    expect(items).toEqual(real);
    expect(cells.slice(real.length).every((cell) => cell === null)).toBe(true);
    expect(vars['Count']).toBe(real.length);
    expect(vars['Capacity']).toBe(cells.length);
  }
});

test('thêm 5 số từ sức chứa 2 thì chép 2 + 4 lần', () => {
  const { vars } = finalState(Array(5).fill('add'));
  expect(vars).toMatchObject({ Count: 5, Capacity: 8, 'Số lần chép': 6, 'Số lần dời': 0 });
});

test('chặn thao tác không vẽ được và nói lý do', () => {
  expect(viz.blocked([], 'remove')).toMatch(/rỗng/);
  expect(viz.blocked(Array(8).fill('add'), 'add')).toMatch(/8/);
  expect(viz.blocked(['add'], 'remove')).toBeUndefined();
});

test('danh sách rỗng vẫn vẽ được', () => {
  expect(finalState([]).items).toEqual([]);
});
