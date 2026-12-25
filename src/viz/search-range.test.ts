import { expect, test } from 'vitest';
import type { LineRow } from './core/types';
import game from './search-range';
import sqrt from './search-range-sqrt';

test('đoán số: vùng còn lại luôn chứa số bí mật và luôn hẹp lại', () => {
  const ids = game.actions.map(({ id }) => id);
  for (let round = 0; round < 200; round++) {
    const ops: string[] = [];
    let size = 101;
    for (;;) {
      const op = ids[Math.floor(Math.random() * ids.length)]!;
      if (game.blocked(ops, op)) break;
      ops.push(op);
      const { l, r } = game.frames(ops).at(-1)!.view.rows[0] as LineRow;
      expect(l).toBeLessThanOrEqual(37);
      expect(r).toBeGreaterThanOrEqual(37);
      expect(r - l + 1).toBeLessThan(size);
      size = r - l + 1;
    }
    expect(size === 1 || ops.length === 40).toBe(true);
  }
});

test('luôn đoán giữa thì không quá 7 lần', () => {
  const ops: string[] = [];
  while (!game.blocked(ops, 'half')) ops.push('half');
  expect(ops.length).toBeLessThanOrEqual(7);
});

test('căn bậc hai nguyên khớp Math.sqrt', () => {
  for (let n = 0; n <= 99; n++) {
    expect(sqrt.frames({ n: String(n) }).at(-1)!.vars!['Trả về']).toBe(Math.floor(Math.sqrt(n)));
  }
  expect(() => sqrt.frames({ n: '-1' })).toThrow('âm');
});
