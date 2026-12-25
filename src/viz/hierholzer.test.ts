import { expect, test } from 'vitest';
import type { Values } from './core/types';
import board from './hierholzer';
import run from './hierholzer-run';

const walk = (shape: string, path: string) => [...path].reduce<Values>((values, v) => board.pick!(values, `v${v}`) ?? values, { shape, path: '' });

test('tự vẽ phong bì', () => {
  expect(board.show(walk('envelope', '012034231')).note).toContain('Xong');
  expect(board.show(walk('envelope', '012031')).note).toContain('Kẹt');
  expect(walk('envelope', '04').path).toBe('0'); // 0 và 4 không có cạnh nối
  expect(walk('envelope', '010').path).toBe('0'); // bấm lại đỉnh vừa rời thì lùi một bước
});

test('Hierholzer khớp với bản C#', () => {
  expect(run.frames({ shape: 'envelope' }).at(-1)!.vars!['Trả về']).toBe('0 1 2 0 3 4 2 3 1');
  expect(run.frames({ shape: 'bow' }).at(-1)!.vars!['Trả về']).toHaveLength(13);
});
