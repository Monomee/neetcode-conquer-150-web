import { expect, test } from 'vitest';
import type { ArrayRow, Frame } from './core/types';
import viz from './bit-operations';
import skills from './bit-operations-mask';

const read = ({ view }: Frame, id: string) => {
  const row = view.rows.find((row) => row.id === id) as ArrayRow;
  return row.cells.reduce((value, cell) => value * 2 + Number(cell!.text), 0);
};

const EXPECTED: Record<string, (a: number, b: number) => number> = {
  and: (a, b) => a & b,
  or: (a, b) => a | b,
  xor: (a, b) => a ^ b,
  not: (a) => 255 - a,
  left: (a) => (a * 2) % 256,
  right: (a) => Math.floor(a / 2),
  drop: (a) => a & (a - 1),
};

test('hàng kết quả khớp phép toán thật', () => {
  for (const [op, compute] of Object.entries(EXPECTED)) {
    for (let round = 0; round < 100; round++) {
      const [a, b] = [Math.floor(Math.random() * 256), Math.floor(Math.random() * 256)];
      const frame = viz.show({ op, a: String(a), b: String(b) });
      expect(read(frame, 'a')).toBe(a);
      expect(read(frame, 'result'), `${op} ${a} ${b}`).toBe(compute(a, b));
      expect(frame.vars!['Kết quả']).toBe(compute(a, b));
    }
  }
});

test('bấm một ô thì đổi đúng bit đó', () => {
  const values = { op: 'and', a: '12', b: '10' };
  expect(viz.pick!(values, 'a0')).toEqual({ ...values, a: '13' });
  expect(viz.pick!(values, 'b3')).toEqual({ ...values, b: '2' });
  expect(viz.pick!(values, 'result0')).toBeUndefined();
});

test.each(['-1', '256', 'x'])('từ chối a = %s', (a) => {
  expect(() => viz.show({ op: 'and', a, b: '1' })).toThrow();
});

test('kỹ năng: khung cuối khớp cách dùng tập hợp', () => {
  const ids = skills.actions.map(({ id }) => id);
  for (let round = 0; round < 200; round++) {
    const has = new Set<string>();
    const ops = Array.from({ length: 8 }, () => ids[Math.floor(Math.random() * ids.length)]!);
    for (const op of ops) {
      const [verb, bit] = op.split('-') as [string, string];
      if (verb === 'on') has.add(bit);
      if (verb === 'off') has.delete(bit);
      if (verb === 'flip') has.has(bit) ? has.delete(bit) : has.add(bit);
    }
    const expected = [...has].reduce((sum, bit) => sum + 2 ** Number(bit), 0);
    expect(skills.frames(ops).at(-1)!.vars!['all']).toBe(expected);
  }
});
