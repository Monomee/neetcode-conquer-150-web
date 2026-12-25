import { heapTree } from './core/heap';
import { readInts } from './core/input';
import { treeRow } from './core/tree';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  const result: Frame[] = [];
  const push = (note: string, line: string, i = -1, wrong = false, vars: Frame['vars'] = {}) => {
    const mark = (at: number): Mark | undefined =>
      i > 0 && at === i ? (wrong ? 'wrong' : 'now') : i > 0 && at === (i - 1) >> 1 ? (wrong ? 'wrong' : 'held') : undefined;
    result.push({
      view: {
        rows: [
          treeRow(heapTree(nums.map((val, at) => ({ key: `node${at}`, val }))), {
            id: 'tree',
            label: 'Nhìn như cây',
            mark: (node) => mark(Number(node.key.slice(4))),
          }),
          {
            kind: 'array',
            id: 'nums',
            label: 'nums',
            cells: nums.map((x, at) => ({ key: `cell${at}`, text: String(x), mark: mark(at) })),
          },
        ],
      },
      note,
      line,
      vars,
    });
  };
  for (let i = 1; i < nums.length; i++) {
    const parent = (i - 1) >> 1;
    if (nums[parent]! > nums[i]!) {
      push(`Cha ${nums[parent]} lớn hơn con ${nums[i]}: phạm luật. Trả về false.`, 'broken', i, true, { 'Trả về': 'false' });
      return result;
    }
    push(`i = ${i}: cha ở ô (${i} - 1) / 2 = ${parent}. ${nums[parent]} không lớn hơn ${nums[i]}: được.`, 'parent', i);
  }
  push(
    nums.length < 2 ? 'Không có cặp cha con nào nên luôn là heap.' : 'Mọi cặp cha con đều đúng: đây là min-heap.',
    'done',
    -1,
    false,
    { 'Trả về': 'true' },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'heap-properties', region: 'is-min-heap' },
  inputs: [{ id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số' }],
  presets: [
    { label: 'Là heap', values: { nums: '1, 4, 2, 6, 5, 3' } },
    { label: 'Không phải heap', values: { nums: '1, 4, 2, 3, 5, 6' } },
    { label: 'Ca đặc biệt: mảng rỗng', values: { nums: '' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
