import { heapTree, siftDown } from './core/heap';
import type { Item } from './core/heap';
import { InputError, readInts } from './core/input';
import { levels, treeRow } from './core/tree';
import type { Frame, Mark, StepsViz, Values } from './core/types';

const bigger = (a: number, b: number) => a > b;

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  if (nums.length < 2) throw new InputError('nums', 'Nhập ít nhất hai số.');
  const items: Item[] = nums.map((val, i) => ({ key: `n${i}`, val }));
  const n = items.length;
  const depth = levels(heapTree(items));
  const swaps = Array<number>(depth).fill(0);
  const result: Frame[] = [];
  let from = n; // mọi nút từ đây trở đi đã là gốc của một heap

  const push = (note: string, line: string, marks: Record<string, Mark> = {}) => {
    const markOf = (item: { key: string }, i: number) => marks[item.key] ?? (i >= from ? ('done' as const) : undefined);
    result.push({
      view: {
        rows: [
          treeRow(heapTree(items), {
            id: 'tree',
            label: 'Nhìn như cây',
            mark: (node) => markOf(node, items.findIndex(({ key }) => key === node.key)),
          }),
          {
            kind: 'array',
            id: 'nums',
            label: 'nums',
            cells: items.map((item, i) => ({ key: `cell-${item.key}`, text: String(item.val), mark: markOf(item, i) })),
          },
        ],
      },
      note,
      line,
      vars: Object.fromEntries(swaps.map((count, level) => [`Tầng ${level + 1}`, `${count} lần đổi`])),
    });
  };

  from = n >> 1;
  push(`Các lá không có con nên đã đúng luật sẵn. Bắt đầu từ nút trong cuối cùng, ô ${n} / 2 - 1 = ${(n >> 1) - 1}.`, 'build');
  for (let i = (n >> 1) - 1; i >= 0; i--) {
    const item = items[i]!;
    const level = Math.floor(Math.log2(i + 1));
    let moves = 0;
    siftDown(items, i, n, bigger, (at, child, moved) => {
      const other = items[moved ? at : child]!;
      if (moved) {
        swaps[level]!++;
        moves++;
      }
      push(
        moved
          ? `${item.val} nhỏ hơn con lớn nhất là ${other.val}: đổi chỗ, ${item.val} chìm xuống một tầng.`
          : `${item.val} không nhỏ hơn con lớn nhất là ${other.val}: ${moves ? 'dừng ở đây' : 'để yên'}.`,
        moved ? 'down' : 'stop',
        { [item.key]: 'now', [other.key]: 'held' },
      );
    });
    from = i;
  }
  push(`Xong: gốc ${items[0]!.val} là số lớn nhất. Tổng cộng ${swaps.reduce((a, b) => a + b, 0)} lần đổi chỗ cho ${n} số.`, 'build');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'heapify', region: 'heap-sort' },
  inputs: [{ id: 'nums', label: 'Mảng nums', hint: 'Từ 2 đến 8 số' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '3, 1, 6, 5, 2, 4, 7' } },
    { label: 'Xấu nhất: tăng dần', values: { nums: '1, 2, 3, 4, 5, 6, 7' } },
    { label: 'Ca đặc biệt: đã là heap', values: { nums: '7, 5, 6, 1, 2, 3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
