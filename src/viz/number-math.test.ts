import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import digits from './number-math';
import multiply from './number-math-multiply';

test('tách chữ số', () => {
  for (const n of ['0', '7', '10', '4205', '-381', '1234567']) {
    const last = digits.frames({ n }).at(-1)!;
    const taken = (last.view.rows[1] as ArrayRow).cells.flatMap((cell) => (cell ? [cell.text] : []));
    expect(taken.join('')).toBe([...n.replace('-', '')].reverse().join(''));
    expect(last.vars!.count).toBe(taken.length);
  }
});

test('nhân bằng gấp đôi', () => {
  for (let a = -20; a <= 20; a += 3) {
    for (let b = 0; b <= 63; b += 5) {
      expect(multiply.frames({ a: String(a), b: String(b) }).at(-1)!.vars!['Trả về']).toBe(a * b + 0);
    }
  }
  expect(() => multiply.frames({ a: '1', b: '-1' })).toThrow('b');
});
