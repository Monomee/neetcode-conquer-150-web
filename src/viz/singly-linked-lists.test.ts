import { expect, test } from 'vitest';
import type { Frame, GraphRow } from './core/types';
import insert from './singly-linked-lists';
import remove from './singly-linked-lists-remove';

const random = (n: number) => Math.floor(Math.random() * n);
const randomNums = () => Array.from({ length: random(6) }, () => random(4));

/** Đi theo mũi tên thật trong hình, từ nút dummy tới null. */
export function follow({ view }: Frame, start = 'dummy') {
  const { nodes, edges } = view.rows[0] as GraphRow;
  const texts: string[] = [];
  for (let key = start; ; ) {
    const next = edges.filter(({ from }) => from === key);
    expect(next, `mỗi nút có đúng một mũi tên: ${key}`).toHaveLength(1);
    key = next[0]!.to;
    if (key === 'null') return texts;
    texts.push(nodes.find((node) => node.key === key)!.text);
    expect(texts.length).toBeLessThan(20);
  }
}

test('chèn vào vị trí k: đi theo mũi tên ra đúng dãy', () => {
  for (let round = 0; round < 200; round++) {
    const nums = randomNums();
    const k = random(nums.length + 1);
    const frames = insert.frames({ nums: nums.join(', '), k: String(k), x: '9' });
    const before = nums.map(String);
    expect(follow(frames[0]!)).toEqual(before);
    expect(follow(frames.at(-1)!)).toEqual(before.toSpliced(k, 0, '9'));
    // giữa chừng không lúc nào mất phần đuôi
    for (const frame of frames.slice(0, -2)) expect(follow(frame)).toEqual(before);
  }
  expect(() => insert.frames({ nums: '1, 2', k: '3', x: '9' })).toThrow('k');
});

test('xóa mọi nút có giá trị cho trước', () => {
  for (let round = 0; round < 200; round++) {
    const nums = randomNums();
    const val = random(4);
    const frames = remove.frames({ nums: nums.join(', '), val: String(val) });
    expect(follow(frames.at(-1)!)).toEqual(nums.filter((x) => x !== val).map(String));
  }
});
