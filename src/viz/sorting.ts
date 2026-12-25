import { InputError, readInt, readInts } from './core/input';
import type { Item } from './core/heap';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  if (nums.length === 0) throw new InputError('nums', 'Nhập ít nhất một số.');
  if (nums.some((x) => x < 0)) throw new InputError('nums', 'Chiều cao cột không được âm.');
  const method = readInt(values, 'method');
  if (method !== 1 && method !== 2) throw new InputError('method', 'Nhập 1 hoặc 2.');
  const items: Item[] = nums.map((val, i) => ({ key: `bar${i}`, val }));
  const result: Frame[] = [];
  const placed = new Set<string>();
  let compared = 0;

  const push = (note: string, line: string, mark: (i: number) => Mark | undefined = () => undefined) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'bars',
            id: 'bars',
            label: method === 1 ? 'Merge sort' : 'Quick sort',
            bars: items.map(({ key, val }, i) => ({ key, value: val, mark: placed.has(key) ? 'done' : mark(i) })),
            arrows: [],
          },
        ],
      },
      note,
      line,
      vars: { 'Số lần so sánh': compared },
    });
  const text = (l: number, r: number) => items.slice(l, r + 1).map(({ val }) => val).join(', ');

  const mergeSort = (l: number, r: number) => {
    if (l >= r) return;
    const mid = (l + r + 1) >> 1; // nửa trái có n / 2 phần tử, như code C#
    mergeSort(l, mid - 1);
    mergeSort(mid, r);
    push(`Hai nửa đã sắp xếp: [${text(l, mid - 1)}] và [${text(mid, r)}]. Ghép bằng cách luôn lấy số nhỏ hơn ở hai đầu.`, 'merge', (i) =>
      i < l || i > r ? undefined : i < mid ? 'held' : 'now',
    );
    const [a, b] = [items.slice(l, mid), items.slice(mid, r + 1)];
    const before = compared;
    for (let k = l; k <= r; k++) {
      if (a.length && b.length) compared++;
      items[k] = !b.length || (a.length && a[0]!.val <= b[0]!.val) ? a.shift()! : b.shift()!;
    }
    push(`Ghép xong thành [${text(l, r)}], tốn ${compared - before} lần so sánh.`, 'merge', (i) => (i < l || i > r ? undefined : 'held'));
  };

  const quickSort = (l: number, r: number) => {
    if (l > r) return;
    if (l === r) {
      placed.add(items[l]!.key);
      return;
    }
    const swap = (a: number, b: number) => ([items[a], items[b]] = [items[b]!, items[a]!]);
    // Code C# chọn ngẫu nhiên. Ở đây luôn lấy số ở giữa để chạy lại vẫn ra cùng một hình.
    swap((l + r) >> 1, r);
    const pivot = items[r]!;
    push(`Đoạn từ ô ${l} tới ${r}: chọn ${pivot.val} làm pivot và để tạm ở cuối.`, 'pivot', (i) => (i === r ? 'now' : i >= l && i < r ? 'held' : undefined));
    let p = l;
    for (let i = l; i < r; i++) {
      compared++;
      if (items[i]!.val < pivot.val) swap(i, p++);
    }
    swap(p, r);
    placed.add(pivot.key);
    push(
      `So ${r - l} lần. ${p - l} số nhỏ hơn ${pivot.val} về bên trái, ${r - p} số còn lại về bên phải. ${pivot.val} đã đứng đúng chỗ cuối cùng.`,
      'place',
      (i) => (i >= l && i <= r ? 'held' : undefined),
    );
    quickSort(l, p - 1);
    quickSort(p + 1, r);
  };

  if (method === 1) mergeSort(0, items.length - 1);
  else quickSort(0, items.length - 1);
  for (const { key } of items) placed.add(key);
  push(`Xong sau ${compared} lần so sánh.`, method === 1 ? 'merge' : 'one');
  return result;
}

const NUMS = '5, 2, 8, 1, 9, 3, 7, 4';

export default {
  kind: 'steps',
  sample: { file: 'sorting', region: 'both' },
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Từ 1 đến 8 số không âm' },
    { id: 'method', label: 'Cách sắp xếp', hint: '1 là merge sort, 2 là quick sort' },
  ],
  presets: [
    { label: 'Merge sort', values: { nums: NUMS, method: '1' } },
    { label: 'Quick sort', values: { nums: NUMS, method: '2' } },
    { label: 'Ca đặc biệt: quick sort chia lệch', values: { nums: '3, 5, 7, 8, 6, 4, 2', method: '2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
