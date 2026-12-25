import { expect, test } from 'vitest';
import board from './dp-state-machine';
import run from './dp-state-machine-run';

test('hai trạng thái theo ngày', () => {
  const values = { prices: '1, 3, 2, 8, 4, 9', fee: '2' };
  expect(board.show({ ...values, day: '0' }).vars).toMatchObject({ 'Không cầm': 0, 'Đang cầm': -1 });
  expect(board.show({ ...values, day: '5' }).vars).toMatchObject({ 'Không cầm': 8 });
  expect(run.frames(values).at(-1)!.vars!['Trả về']).toBe(8);
  expect(run.frames({ prices: '9, 5, 2', fee: '1' }).at(-1)!.vars!['Trả về']).toBe(0);
});
