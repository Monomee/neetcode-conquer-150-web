import { expect, test } from 'vitest';
import type { GraphRow } from './core/types';
import build from './trie';
import suggest from './trie-suggest';

const nodes = (frame: { view: { rows: unknown[] } }) => (frame.view.rows[0] as GraphRow).nodes;

test('từ chung đầu thì dùng chung đường', () => {
  const last = build.frames({ words: 'an anh am', prefix: 'an' }).at(-1)!;
  expect(nodes(last)).toHaveLength(1 + 4); // gốc, a, n, h, m
  expect(last.vars!['Gợi ý']).toBe('an, anh');
  expect(build.frames({ words: 'an anh', prefix: 'b' }).at(-1)!.vars!['Gợi ý']).toBe('không có');
  expect(build.frames({ words: 'an anh', prefix: '' }).at(-1)!.vars!['Gợi ý']).toBe('an, anh');
});

test('gom từ dưới một nút', () => {
  expect(suggest.frames({ words: 'ca cam cao co', prefix: 'ca' }).at(-1)!.vars!.result).toBe('ca, cam, cao');
  expect(() => suggest.frames({ words: 'ca co', prefix: 'x' })).toThrow('tiền tố');
});
