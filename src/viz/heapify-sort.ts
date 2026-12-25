import { heapTree, siftDown } from './core/heap';
import type { Item } from './core/heap';
import { InputError, readInts } from './core/input';
import { levels, treeRow } from './core/tree';
import type { Frame, Mark, StepsViz, Values } from './core/types';

const bigger = (a: number, b: number) => a > b;

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  if (nums.length === 0) throw new InputError('nums', 'Nhập ít nhất một số.');
  const items: Item[] = nums.map((val, i) => ({ key: `n${i}`, val }));
  const n = items.length;
  const size = { columns: n, rows: levels(heapTree(items)) };
  const result: Frame[] = [];
  let heap = n; // phần heap là heap phần tử đầu, phía sau đã xếp xong

  const push = (note: string, line: string, marks: Record<string, Mark> = {}) =>
    result.push({
      view: {
        rows: [
          treeRow(heapTree(items.slice(0, heap)), { ...size, id: 'tree', label: 'Phần còn là heap', mark: (node) => marks[node.key] }),
          {
            kind: 'array',
            id: 'nums',
            label: 'nums',
            cells: items.map((item, i) => ({ key: `cell-${item.key}`, text: String(item.val), mark: i >= heap ? 'done' : marks[item.key] })),
          },
        ],
      },
      note,
      line,
    });

  for (let i = (n >> 1) - 1; i >= 0; i--) siftDown(items, i, n, bigger);
  push(`Dựng max-heap như hình trên. Số lớn nhất, ${items[0]!.val}, đang ở gốc.`, 'build', { [items[0]!.key]: 'now' });
  for (let end = n - 1; end > 0; end--) {
    const [top, last] = [items[0]!, items[end]!];
    [items[0], items[end]] = [last, top];
    heap = end;
    push(`Đổi ${top.val} với phần tử cuối của heap. ${top.val} về đúng chỗ, heap ngắn lại một ô.`, 'swap', { [last.key]: 'now' });
    let moves = 0;
    siftDown(items, 0, end, bigger, (_i, _child, moved) => void (moved && moves++));
    if (end > 1) {
      push(
        moves ? `${last.val} chìm xuống ${moves} tầng. Số lớn nhất của phần còn lại lên gốc: ${items[0]!.val}.` : `${last.val} vẫn là lớn nhất nên ở lại gốc.`,
        'sink',
        { [last.key]: 'held', [items[0]!.key]: 'now' },
      );
    }
  }
  heap = 0;
  push('Heap chỉ còn một phần tử, và nó là số nhỏ nhất. Mảng đã tăng dần.', 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'heapify', region: 'heap-sort' },
  inputs: [{ id: 'nums', label: 'Mảng nums', hint: 'Từ 1 đến 8 số' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '3, 1, 6, 5, 2, 4' } },
    { label: 'Ca đặc biệt: bằng nhau', values: { nums: '4, 4, 4' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
