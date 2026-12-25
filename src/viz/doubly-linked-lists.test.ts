import { expect, test } from 'vitest';
import type { Frame, GraphRow } from './core/types';
import browser from './doubly-linked-lists-browser';
import links from './doubly-linked-lists';

function read({ view }: Frame, start: string, end: string, side: 'next' | 'prev') {
  const { nodes, edges } = view.rows[0] as GraphRow;
  const texts: string[] = [];
  for (let key = start; ; ) {
    const step = edges.find((edge) => edge.key === `${key}/${side}`)!;
    key = step.to;
    if (key === end) return texts;
    texts.push(nodes.find((node) => node.key === key)!.text);
    expect(texts.length).toBeLessThan(20);
  }
}

test('sau mỗi thao tác, đọc xuôi và đọc ngược ra cùng một dãy', () => {
  const ids = links.actions.map(({ id }) => id);
  for (let round = 0; round < 200; round++) {
    const ops: string[] = [];
    const expected: string[] = [];
    let made = 0;
    for (let i = 0; i < 10; i++) {
      const op = ids[Math.floor(Math.random() * ids.length)]!;
      if (links.blocked(ops, op)) continue;
      ops.push(op);
      if (op === 'first') expected.unshift(String.fromCharCode(65 + made++));
      if (op === 'last') expected.push(String.fromCharCode(65 + made++));
      if (op === 'middle') expected.splice(Math.floor(expected.length / 2), 1);
      const last = links.frames(ops).at(-1)!;
      expect(read(last, 'head', 'tail', 'next')).toEqual(expected);
      expect(read(last, 'tail', 'head', 'prev')).toEqual(expected.toReversed());
    }
  }
});

test('lịch sử trình duyệt khớp cách dùng mảng và một chỉ số', () => {
  const ids = browser.actions.map(({ id }) => id);
  for (let round = 0; round < 200; round++) {
    const ops: string[] = [];
    let pages = ['A'];
    let current = 0;
    let made = 1;
    for (let i = 0; i < 12; i++) {
      const op = ids[Math.floor(Math.random() * ids.length)]!;
      const reason = browser.blocked(ops, op);
      if (op === 'back') expect(Boolean(reason)).toBe(current === 0);
      if (op === 'forward') expect(Boolean(reason)).toBe(current === pages.length - 1);
      if (reason) continue;
      ops.push(op);
      if (op === 'back') current--;
      if (op === 'forward') current++;
      if (op === 'visit') {
        pages = [...pages.slice(0, ++current), String.fromCharCode(65 + made++)];
      }
      expect(browser.frames(ops).at(-1)!.vars!['Đang xem']).toBe(pages[current]);
    }
  }
});
