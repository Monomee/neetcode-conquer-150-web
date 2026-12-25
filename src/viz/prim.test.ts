import { expect, test } from 'vitest';
import { BUILDINGS } from './core/network';
import kruskal from './kruskal';
import prim from './prim';

test('Prim và Kruskal ra cùng tổng', () => {
  expect(prim.frames({ links: BUILDINGS }).at(-1)!.vars!['Tổng giá']).toBe(13);
  expect(kruskal.frames({ links: BUILDINGS }).at(-1)!.vars!['Trả về']).toBe(13);
});

test('không nối được hết', () => {
  expect(prim.frames({ links: '0-1:2, 2-3:1' }).at(-1)!.note).toContain('không nối được');
});
