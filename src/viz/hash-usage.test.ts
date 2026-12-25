import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import viz from './hash-usage';

const answer = (text: string) => {
  const { view } = viz.frames({ text }).at(-1)!;
  return (view.rows[0] as ArrayRow).cells.findIndex((cell) => cell?.mark === 'done');
};

test('khung cuối khớp cách đếm lại từng ký tự', () => {
  for (let round = 0; round < 500; round++) {
    const text = Array.from({ length: Math.floor(Math.random() * 9) }, () =>
      'abcde'.charAt(Math.random() * 5),
    ).join('');
    const naive = [...text].findIndex((c) => text.split(c).length === 2);
    expect(answer(text), text).toBe(naive);
  }
});

test('chuỗi rỗng không lỗi', () => {
  expect(answer('')).toBe(-1);
});

test('từ chối chuỗi quá dài và ký tự lạ', () => {
  expect(() => viz.frames({ text: 'abcdefghi' })).toThrow('8');
  expect(() => viz.frames({ text: 'a b' })).toThrow('chữ cái');
});
