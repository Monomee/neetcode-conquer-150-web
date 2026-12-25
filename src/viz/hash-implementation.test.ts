import { expect, test } from 'vitest';
import type { BucketsRow } from './core/types';
import viz, { hash } from './hash-implementation';

const table = (keys: string[], find: string) => {
  const last = viz.frames({ keys: keys.join(', '), find }).at(-1)!;
  return { last, row: last.view.rows[0] as BucketsRow };
};
const pick = <T>(from: T[]) => from[Math.floor(Math.random() * from.length)]!;

// Cùng các giá trị này nằm trong samples/Tests/hash-implementation.cs
test.each([
  ['', 0],
  ['cat', 98262],
  ['mèo', 112052],
  ['Aab', 65570],
  ['BCC', 65570],
  ['zzzzzzzz', 237460736],
])('hàm băm khớp bản C#: "%s"', (key, expected) => {
  expect(hash(key)).toBe(expected);
});

test('khung cuối khớp Map: đủ khóa, đúng giá trị, đúng ngăn, tra đúng', () => {
  const words = ['cat', 'bee', 'fox', 'cow', 'hen', 'a', 'Aab', 'AbC', 'BBb', 'BCC', 'mèo'];
  for (let round = 0; round < 500; round++) {
    const keys = Array.from({ length: Math.floor(Math.random() * 6) }, () => pick(words));
    const find = pick(words);
    const expected = new Map(keys.map((key, i) => [key, i + 1]));
    const { last, row } = table(keys, find);

    const found = row.buckets.flatMap(({ chain }, at) =>
      chain.map(({ text }) => {
        const [key, value] = text.split('=');
        expect(hash(key!) % row.buckets.length).toBe(at);
        return [key!, Number(value)] as const;
      }),
    );
    expect(found).toHaveLength(expected.size);
    expect(new Map(found)).toEqual(expected);
    expect(expected.size).toBeLessThanOrEqual(row.buckets.length);
    expect(last.line).toBe(expected.has(find) ? 'get-found' : 'get-missing');
    if (expected.has(find)) expect(last.note).toContain(`trả về ${expected.get(find)}`);
  }
});

test('cùng hash thì giãn bảng cũng không tách ra được', () => {
  const { last, row } = table(['Aab', 'AbC', 'BBb', 'BCC', 'cat'], 'BCC');
  expect(row.buckets).toHaveLength(8);
  expect(Math.max(...row.buckets.map(({ chain }) => chain.length))).toBe(4);
  expect(last.vars!['Số lần so khóa']).toBe(4);
});

test('bảng rỗng vẫn tra được', () => {
  expect(table([], 'cat').last.line).toBe('get-missing');
});

test.each([
  ['quá nhiều khóa', 'a b c d e f', 'a', '5'],
  ['khóa quá dài', 'meow', 'a', '3'],
  ['ký tự lạ', 'a!', 'a', 'chữ cái'],
  ['khóa cần tra trống', 'a', ' ', 'một khóa'],
  ['hai khóa cần tra', 'a', 'a b', 'một khóa'],
])('từ chối: %s', (_name, keys, find, message) => {
  expect(() => viz.frames({ keys, find })).toThrow(message);
});
