import { expect, test } from 'vitest';
import type { GraphRow } from './core/types';
import board from './intro-to-graphs';
import judge from './intro-to-graphs-judge';

const look = (edges: string, n: string, directed = '0') => board.show({ edges, n, directed }).vars!;

test('nhãn liên thông và chu trình', () => {
  expect(look('0-1 1-2', '3')).toMatchObject({ 'Liên thông': 'có', 'Có chu trình': 'không', 'Là cây': 'có' });
  expect(look('0-1 1-2 2-0', '3')).toMatchObject({ 'Liên thông': 'có', 'Có chu trình': 'có', 'Là cây': 'không' });
  expect(look('0-1', '3')).toMatchObject({ 'Liên thông': 'không, 2 phần', 'Là cây': 'không' });
  // cùng ba cạnh, đổi chiều một cạnh thì hết vòng
  expect(look('0-1 1-2 2-0', '3', '1')).toMatchObject({ 'Có chu trình': 'có' });
  expect(look('0-1 1-2 0-2', '3', '1')).toMatchObject({ 'Có chu trình': 'không' });
});

test('bấm hai đỉnh thì nối, bấm lại thì bỏ', () => {
  const start = { edges: '0-1', n: '3', directed: '0', from: '' };
  const chosen = board.pick!(start, 'v1')!;
  expect(chosen.from).toBe('1');
  const joined = board.pick!(chosen, 'v2')!;
  expect(joined).toMatchObject({ from: '', edges: '0-1, 1-2' });
  expect(board.pick!({ ...joined, from: '1' }, 'v0')).toMatchObject({ edges: '1-2', from: '' });
  expect(board.pick!(chosen, 'v1')).toMatchObject({ from: '', edges: '0-1' });
  expect((board.show(joined).view.rows[0] as GraphRow).edges).toHaveLength(2);
});

test('tìm người ai cũng tin', () => {
  const run = (trust: string, n: string) => judge.frames({ trust, n }).at(-1)!.vars!['Trả về'];
  expect(run('1-3 2-3', '3')).toBe(3);
  expect(run('1-3 2-3 3-1', '3')).toBe(-1);
  expect(run('', '1')).toBe(1);
});
