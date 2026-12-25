import type { Tree } from './tree';

export type Item = { key: string; val: number };
type Before = (a: number, b: number) => boolean; // a phải đứng trên b

/** Mảng nhìn như cây: con của ô i là ô 2i + 1 và 2i + 2. Khóa của nút giữ theo phần tử. */
export const heapTree = (items: Item[], i = 0): Tree | null => {
  const item = items[i];
  return item ? { ...item, left: heapTree(items, 2 * i + 1), right: heapTree(items, 2 * i + 2) } : null;
};

const swap = (items: Item[], a: number, b: number) => ([items[a], items[b]] = [items[b]!, items[a]!]);

/** Nổi lên. `step` được gọi sau mỗi lần đổi chỗ, với vị trí mới và vị trí cũ. */
export function siftUp(items: Item[], i: number, before: Before, step: (to: number, from: number) => void = () => {}) {
  for (let parent; i > 0 && before(items[i]!.val, items[(parent = (i - 1) >> 1)]!.val); i = parent) {
    swap(items, i, parent);
    step(parent, i);
  }
}

/** Chìm xuống trong `size` phần tử đầu. `child` là con được chọn, `moved` là có đổi chỗ hay dừng lại. */
export function siftDown(
  items: Item[],
  i: number,
  size: number,
  before: Before,
  step: (i: number, child: number, moved: boolean) => void = () => {},
) {
  while (2 * i + 1 < size) {
    let child = 2 * i + 1;
    if (child + 1 < size && before(items[child + 1]!.val, items[child]!.val)) child++;
    if (!before(items[child]!.val, items[i]!.val)) return step(i, child, false);
    swap(items, i, child);
    step(i, child, true);
    i = child;
  }
}
