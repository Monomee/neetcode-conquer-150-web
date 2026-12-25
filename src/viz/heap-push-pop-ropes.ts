import { heapTree, siftDown, siftUp } from './core/heap';
import type { Item } from './core/heap';
import { InputError, readInts } from './core/input';
import { levels, treeRow } from './core/tree';
import type { Frame, Mark, StepsViz, Values } from './core/types';

const smaller = (a: number, b: number) => a < b;

function frames(values: Values): Frame[] {
  const lengths = readInts(values, 'lengths', 7);
  if (lengths.some((x) => x < 1)) throw new InputError('lengths', 'Độ dài dây phải từ 1 trở lên.');
  const heap: Item[] = [];
  const add = (item: Item) => {
    heap.push(item);
    siftUp(heap, heap.length - 1, smaller);
  };
  const take = () => {
    const top = heap[0]!;
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      siftDown(heap, 0, heap.length, smaller);
    }
    return top;
  };
  lengths.forEach((val, i) => add({ key: `rope${i}`, val }));
  const size = { columns: lengths.length, rows: Math.max(1, levels(heapTree(heap))) };
  const result: Frame[] = [];
  let cost = 0;
  let taken: Item[] = [];

  const push = (note: string, line: string, marks: Record<string, Mark> = {}, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          treeRow(heapTree(heap), { ...size, id: 'heap', label: 'Heap các đoạn dây', mark: (node) => marks[node.key] }),
          {
            kind: 'array',
            id: 'taken',
            label: 'Hai đoạn vừa lấy ra',
            indexes: ['', ''],
            cells: [0, 1].map((i) => (taken[i] ? { key: `taken-${taken[i].key}`, text: String(taken[i].val), mark: 'now', from: taken[i].key } : null)),
          },
        ],
      },
      note,
      line,
      vars: { cost, ...vars },
    });

  push(lengths.length < 2 ? 'Không đủ hai đoạn để nối.' : 'Cho mọi đoạn vào heap. Đoạn ngắn nhất ở gốc.', 'start');
  for (let joined = 0; heap.length > 1; joined++) {
    const [a, b] = [take(), take()];
    taken = [a, b];
    push(`Lấy ra hai đoạn ngắn nhất: ${a.val} và ${b.val}. Nối chúng tốn ${a.val + b.val}.`, 'take');
    const rope = { key: `joined${joined}`, val: a.val + b.val };
    cost += rope.val;
    taken = [];
    add(rope);
    push(`Tổng chi phí là ${cost}. Đoạn mới dài ${rope.val} quay lại heap${heap.length > 1 ? ' vì còn phải nối tiếp' : ''}.`, 'join', { [rope.key]: 'done' });
  }
  push(lengths.length < 2 ? 'Không nối lần nào nên chi phí là 0.' : `Chỉ còn một đoạn. Chi phí nhỏ nhất là ${cost}.`, 'done', {}, { 'Trả về': cost });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'heap-push-pop', region: 'ropes' },
  inputs: [{ id: 'lengths', label: 'Độ dài các đoạn dây', hint: 'Tối đa 7 số dương' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { lengths: '4, 3, 2, 6' } },
    { label: 'Ca đặc biệt: một đoạn', values: { lengths: '5' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
