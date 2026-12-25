import { expect, test } from 'vitest';
import coins from './greedy';
import cookies from './greedy-cookies';
import reach from './greedy-reach';

test('tham lam thua ở bộ xu 1, 3, 4', () => {
  const vars = (set: string, amount: string) => coins.show({ coins: set, amount }).vars!;
  expect(vars('1, 3, 4', '6')).toMatchObject({ 'Tham lam': '3 đồng', 'Ít nhất': '2 đồng' });
  expect(vars('1, 2, 5', '9')).toMatchObject({ 'Tham lam': '3 đồng', 'Ít nhất': '3 đồng' });
  expect(() => vars('2, 3', '6')).toThrow();
});

test('chia bánh', () => {
  const run = (needs: string, list: string) => cookies.frames({ needs, cookies: list }).at(-1)!.vars!['Trả về'];
  expect(run('3, 1, 5', '2, 4, 3')).toBe(2);
  expect(run('5, 6', '1, 2')).toBe(0);
});

test('giữ vị trí xa nhất', () => {
  const vars = (i: string) => reach.show({ reach: '2, 1, 3, 0, 1, 1, 0', i }).vars!;
  expect(vars('0')).toMatchObject({ 'Xa nhất': 2 });
  expect(vars('2')).toMatchObject({ 'Xa nhất': 5 });
});
