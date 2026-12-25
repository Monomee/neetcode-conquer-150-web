import { InputError, readInt } from './core/input';
import type { DirectViz, Frame, Values } from './core/types';

export type Item = { weight: number; value: number };
const MOST_ITEMS = 4;
const MOST_CAPACITY = 7;

export function readBag(values: Values): { items: Item[]; capacity: number } {
  const parts = (values.items ?? '').split(/[\s,]+/).filter(Boolean);
  if (!parts.length || parts.length > MOST_ITEMS) throw new InputError('items', `Nhập từ 1 đến ${MOST_ITEMS} món.`);
  const items = parts.map((part) => {
    const [, weight, value] = /^(\d)\/(\d{1,2})$/.exec(part) ?? [];
    if (!Number(weight)) throw new InputError('items', `"${part}" chưa đúng dạng nặng/giá. Ví dụ đúng: 2/3.`);
    return { weight: Number(weight), value: Number(value) };
  });
  const capacity = readInt(values, 'capacity');
  if (capacity < 1 || capacity > MOST_CAPACITY) throw new InputError('capacity', `Sức chứa từ 1 đến ${MOST_CAPACITY}.`);
  return { items, capacity };
}
export const bagInputs = [
  { id: 'items', label: 'Các món, dạng nặng/giá', hint: `Tối đa ${MOST_ITEMS} món` },
  { id: 'capacity', label: 'capacity', hint: `Từ 1 đến ${MOST_CAPACITY}` },
];

function show(values: Values): Frame {
  const { items, capacity } = readBag(values);
  const dp = [Array<number>(capacity + 1).fill(0)];
  for (const { weight, value } of items) {
    const above = dp.at(-1)!;
    dp.push(above.map((skip, c) => (c >= weight ? Math.max(skip, above[c - weight]! + value) : skip)));
  }
  const [row = 0, col = 0] = (values.focus ?? '').split('-').map(Number);
  const i = Math.min(row, items.length);
  const c = Math.min(col, capacity);
  const item = items[i - 1];
  const skip = item && dp[i - 1]![c]!;
  const from = item && c >= item.weight ? c - item.weight : undefined;
  const take = item && from !== undefined ? dp[i - 1]![from]! + item.value : undefined;
  const took = take !== undefined && take > skip!;
  return {
    view: {
      rows: [
        {
          kind: 'grid',
          id: 'dp',
          label: 'Hàng: xét tới món nào. Cột: sức chứa',
          rowNames: ['chưa', ...items.map(({ weight, value }) => `${weight}/${value}`)],
          cells: dp.map((line, r) =>
            line.map((x, at) => ({
              key: `d${r}-${at}`,
              text: String(x),
              mark: r === i && at === c ? 'now' : item && r === i - 1 && at === c ? (took ? 'held' : 'done') : r === i - 1 && at === from ? (took ? 'done' : 'held') : undefined,
            })),
          ),
        },
      ],
    },
    note: !item
      ? 'Hàng đầu: chưa xét món nào nên giá trị là 0.'
      : take === undefined
        ? `Món nặng ${item.weight} không vừa sức chứa ${c}, chỉ còn cách không lấy: chép số ${skip} ở ô ngay trên.`
        : `Không lấy: ${skip}, ở ô ngay trên. Lấy: chừa chỗ ${item.weight}, được ${dp[i - 1]![from!]} + ${item.value} = ${take}. ${took ? 'Nên lấy' : 'Không cần lấy'}.`,
    vars: { [`dp[${i}, ${c}]`]: dp[i]![c]!, 'Đáp án': dp.at(-1)!.at(-1)! },
  };
}

export default {
  kind: 'direct',
  inputs: bagInputs,
  presets: [
    { label: 'Dữ liệu mẫu', values: { items: '2/3, 3/4, 4/5', capacity: '7', focus: '3-7' } },
    { label: 'Ca đặc biệt: món quá nặng', values: { items: '3/4, 9/9', capacity: '5', focus: '2-5' } },
  ],
  hover: true,
  pick(values, key) {
    const focus = /^d(\d+-\d+)$/.exec(key)?.[1];
    return focus ? { ...values, focus } : undefined;
  },
  show,
} satisfies DirectViz as DirectViz;
