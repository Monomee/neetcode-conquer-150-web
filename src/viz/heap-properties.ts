import { heapTree } from './core/heap';
import { InputError, readInt, readInts } from './core/input';
import { treeRow } from './core/tree';
import type { DirectViz, Frame, Mark, Values } from './core/types';

const indexOf = (key: string) => Number(/\d+$/.exec(key)![0]);

function show(values: Values): Frame {
  const nums = readInts(values, 'nums', 8);
  if (nums.length === 0) throw new InputError('nums', 'Nhập ít nhất một số.');
  const at = Math.min(readInt(values, 'at'), nums.length - 1);
  if (at < 0) throw new InputError('at', 'Chỉ số không được âm.');
  const parent = at === 0 ? -1 : (at - 1) >> 1;
  const children = [2 * at + 1, 2 * at + 2].filter((i) => i < nums.length);
  const wrong = nums.findIndex((x, i) => i > 0 && nums[(i - 1) >> 1]! > x);
  const mark = (i: number): Mark | undefined => (i === at ? 'now' : i === parent || children.includes(i) ? 'held' : undefined);
  const up = parent < 0 ? 'Nó là gốc nên không có cha' : `Cha ở ô (${at} - 1) / 2 = ${parent}`;
  const down = children.length === 0 ? `Ô 2 × ${at} + 1 = ${2 * at + 1} nằm ngoài mảng nên nó là lá` : `Con ở ô ${children.join(' và ')}`;
  return {
    view: {
      rows: [
        treeRow(heapTree(nums.map((val, i) => ({ key: `node${i}`, val }))), {
          id: 'tree',
          label: 'Cùng dữ liệu, nhìn như cây',
          mark: (node) => mark(indexOf(node.key)),
          edge: (child) => {
            const i = indexOf(child.key);
            return nums[(i - 1) >> 1]! > nums[i]! ? 'wrong' : undefined;
          },
        }),
        {
          kind: 'array',
          id: 'nums',
          label: 'Cất trong mảng',
          cells: nums.map((x, i) => ({ key: `cell${i}`, text: String(x), mark: mark(i) })),
        },
      ],
    },
    note: `Ô ${at} chứa ${nums[at]}. ${up}. ${down}.${
      wrong < 0 ? '' : ` Cạnh đỏ là chỗ phạm luật: ${nums[(wrong - 1) >> 1]} đứng trên ${nums[wrong]}.`
    }`,
    vars: { 'Là min-heap': wrong < 0 ? 'có' : 'không' },
  };
}

export default {
  kind: 'direct',
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Từ 1 đến 8 số' },
    { id: 'at', label: 'Ô đang xem', hint: 'Chỉ số, đếm từ 0' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '1, 3, 2, 7, 4, 5, 6', at: '1' } },
    { label: 'Phạm luật', values: { nums: '1, 5, 2, 3, 8, 6', at: '3' } },
    { label: 'Ca đặc biệt: một phần tử', values: { nums: '9', at: '0' } },
  ],
  pick: (values, key) => ({ ...values, at: String(indexOf(key)) }),
  hover: true,
  show,
} satisfies DirectViz as DirectViz;
