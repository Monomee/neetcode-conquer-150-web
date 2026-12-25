import { expect, test } from 'vitest';
import type { ArrayRow, StackRow } from './core/types';
import plates from './stacks';
import pairs from './stacks-pairs';

const removeNaive = (s: string): string => {
  const at = [...s].findIndex((c, i) => c === s[i + 1]);
  return at < 0 ? s : removeNaive(s.slice(0, at) + s.slice(at + 2));
};

test('chồng đĩa khớp một mảng thường, bấm ngẫu nhiên', () => {
  for (let round = 0; round < 200; round++) {
    const ops: string[] = [];
    const model: number[] = [];
    const gone: number[] = [];
    let next = 10;
    for (let step = 0; step < 25; step++) {
      const op = ['push', 'pop', 'peek'][Math.floor(Math.random() * 3)]!;
      if (plates.blocked(ops, op)) {
        if (op !== 'push') expect(model).toHaveLength(0);
        continue;
      }
      ops.push(op);
      if (op === 'push') {
        model.push(next);
        next += 10;
      } else if (op === 'pop') gone.push(model.pop()!);
    }
    const [stack, out] = plates.frames(ops).at(-1)!.view.rows as [StackRow, ArrayRow];
    expect(stack.items.map(({ text }) => Number(text))).toEqual(model);
    expect(model.length).toBeLessThanOrEqual(stack.room);
    expect(out.cells.flatMap((cell) => (cell ? Number(cell.text) : []))).toEqual(gone);
  }
});

test('xóa cặp: khung cuối khớp cách xóa từng cặp', () => {
  for (let round = 0; round < 300; round++) {
    const s = Array.from({ length: Math.floor(Math.random() * 9) }, () => 'abc'.charAt(Math.random() * 3)).join('');
    const frames = pairs.frames({ text: s });
    const stack = frames.at(-1)!.view.rows[1] as StackRow;
    expect(stack.items.map(({ text }) => text).join(''), s).toBe(removeNaive(s));
    for (const { view } of frames) {
      const { items, room } = view.rows[1] as StackRow;
      expect(items.length).toBeLessThanOrEqual(room);
    }
  }
});
