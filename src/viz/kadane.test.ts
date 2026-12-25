import { expect, test } from 'vitest';
import board from './kadane';
import turbulent from './kadane-turbulent';

test('đi tiếp hay bắt đầu lại', () => {
  const vars = (nums: string, i: string) => board.show({ nums, i }).vars!;
  expect(vars('4, -6, 3, 5, -2', '4')).toMatchObject({ 'Cao nhất tới giờ': 8 });
  expect(vars('-3, -1, -2', '2')).toMatchObject({ 'Cao nhất tới giờ': -1 });
  expect(board.show({ nums: '4, -6, 3', i: '2' }).note).toContain('bắt đầu lại');
});

test('đoạn dao động', () => {
  const run = (nums: string) => turbulent.frames({ nums }).at(-1)!.vars!['Trả về'];
  expect(run('9, 4, 7, 2, 5, 5')).toBe(5);
  expect(run('4, 8, 12')).toBe(2);
  expect(run('3, 3')).toBe(1);
  // cùng chiều với bước trước thì không được nói là nối tiếp
  const notes = turbulent.frames({ nums: '2, 6, 9, 3' }).map(({ note }) => note);
  expect(notes[2]).toContain('đoạn mới');
  expect(notes[3]).toContain('nối vào đoạn vừa đi lên');
});
