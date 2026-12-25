import { InputError, readInts } from './core/input';
import { pointersAt } from './core/pointers';
import type { Item } from './core/heap';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  if (nums.some((x) => x < 0 || x > 2)) throw new InputError('nums', 'Mảng chỉ chứa 0, 1 và 2.');
  const items: Item[] = nums.map((val, i) => ({ key: `n${i}`, val }));
  const result: Frame[] = [];
  let low = 0;
  let i = 0;
  let high = nums.length - 1;

  const push = (note: string, line: string) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: 'nums: đã chốt ở hai đầu, số 1 ở giữa',
            cells: items.map(({ key, val }, at) => ({
              key,
              text: String(val),
              mark: at < low || at > high ? 'done' : at === i ? 'now' : at < i ? 'held' : undefined,
            })),
            pointers: nums.length ? pointersAt({ low, i, high: Math.max(0, high) }) : [],
          },
        ],
      },
      note,
      line,
    });
  const swap = (a: number, b: number) => ([items[a], items[b]] = [items[b]!, items[a]!]);

  push(nums.length ? 'Trước low toàn số 0, sau high toàn số 2. Lúc đầu cả hai vùng đều rỗng.' : 'Mảng rỗng: i đã vượt quá high nên xong luôn.', 'start');
  while (i <= high) {
    if (items[i]!.val === 0) {
      swap(i, low);
      low++;
      i++;
      push('Gặp 0: đổi về vùng đầu. Số vừa đổi ra chắc chắn là 1 hoặc chính nó, nên i đi tiếp được.', 'zero');
    } else if (items[i]!.val === 2) {
      swap(i, high);
      high--;
      push('Gặp 2: đổi về vùng cuối. Số vừa đổi tới chưa ai xét, nên i đứng yên.', 'two');
    } else {
      i++;
      push('Gặp 1: đang ở đúng vùng giữa, chỉ cần đi tiếp.', 'one');
    }
  }
  if (nums.length) push('i đã vượt high: không còn số nào chưa xét.', 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'sorting', region: 'sort-colors' },
  inputs: [{ id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số, chỉ gồm 0, 1, 2' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '2, 0, 2, 1, 1, 0' } },
    { label: 'Ca đặc biệt: toàn số 2', values: { nums: '2, 2, 2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
