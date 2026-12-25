import { heapTree, siftDown, siftUp } from './core/heap';
import type { Item } from './core/heap';
import { InputError, readInts } from './core/input';
import { treeRow } from './core/tree';
import type { DirectViz, Frame, GraphRow, Values } from './core/types';

const MOST = 7;
type Heap = { items: Item[]; before: (a: number, b: number) => boolean };

function add({ items, before }: Heap, item: Item) {
  items.push(item);
  siftUp(items, items.length - 1, before);
}

function take({ items, before }: Heap): Item {
  const top = items[0]!;
  const last = items.pop()!;
  if (items.length) {
    items[0] = last;
    siftDown(items, 0, items.length, before);
  }
  return top;
}

function show(values: Values): Frame {
  const nums = readInts(values, 'nums', MOST);
  if (nums.length < MOST) throw new InputError('nums', `Nhập đúng ${MOST} số.`);
  const n = Number(values.n);
  const small: Heap = { items: [], before: (a, b) => a > b };
  const large: Heap = { items: [], before: (a, b) => a < b };
  let note = '';
  nums.slice(0, n).forEach((val, i) => {
    const item = { key: `n${i}`, val };
    const top = small.items[0]?.val;
    const toSmall = top === undefined || val <= top;
    add(toSmall ? small : large, item);
    note =
      top === undefined
        ? `Số đầu tiên, ${val}, vào nửa nhỏ.`
        : `${val} ${toSmall ? 'không lớn' : 'lớn'} hơn đỉnh ${top} của nửa nhỏ nên vào nửa ${toSmall ? 'nhỏ' : 'lớn'}.`;
    const [a, b] = [small.items.length, large.items.length];
    if (a > b + 1) {
      const moved = take(small);
      add(large, moved);
      note += ` Nửa nhỏ thừa: chuyển đỉnh ${moved.val} sang nửa lớn.`;
    } else if (b > a) {
      const moved = take(large);
      add(small, moved);
      note += ` Nửa lớn đông hơn: chuyển đỉnh ${moved.val} sang nửa nhỏ.`;
    } else note += ' Hai bên vẫn cân, không phải chuyển.';
  });
  const row = (id: string, label: string, { items }: Heap): GraphRow =>
    treeRow(heapTree(items), {
      id,
      label,
      columns: 5,
      rows: 3,
      mark: (node) => (node.key === items[0]?.key ? 'now' : node.key === `n${n - 1}` ? 'held' : undefined),
    });
  const upper = row('small', 'Nửa nhỏ: max-heap, vẽ lật ngược', small);
  return {
    view: {
      rows: [
        // Lật ngược để hai đỉnh nằm sát nhau ở giữa.
        { ...upper, nodes: upper.nodes.map((node) => ({ ...node, y: 2 - node.y })) },
        row('large', 'Nửa lớn: min-heap', large),
      ],
    },
    note,
    vars: { 'Nửa nhỏ': `${small.items.length} số`, 'Nửa lớn': `${large.items.length} số` },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'nums', label: 'Dãy số đến dần', hint: `Đúng ${MOST} số` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '5, 12, 3, 9, 20, 1, 7', n: '4' } },
    { label: 'Ca đặc biệt: tăng dần', values: { nums: '1, 2, 3, 4, 5, 6, 7', n: '3' } },
  ],
  sliders: [{ id: 'n', label: 'Số đã đến', stops: Array.from({ length: MOST }, (_, i) => i + 1) }],
  show,
} satisfies DirectViz as DirectViz;
