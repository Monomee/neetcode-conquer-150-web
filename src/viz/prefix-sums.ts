import { readInts } from './core/input';
import type { DirectViz, Frame, Values } from './core/types';

const read = (values: Values) => readInts(values, 'nums', 8);
const minus = (value: number) => (value < 0 ? `(${value})` : String(value));

function show(values: Values): Frame {
  const nums = read(values);
  const prefix = [0];
  for (const x of nums) prefix.push(prefix.at(-1)! + x);
  const empty = nums.length === 0;
  const l = Number(values.l);
  const r = Number(values.r);
  const total = empty ? 0 : prefix[r + 1]! - prefix[l]!;

  return {
    view: {
      rows: [
        {
          kind: 'array',
          id: 'nums',
          label: 'nums',
          shift: 0.5,
          cells: nums.map((x, i) => ({
            key: `nums${i}`,
            text: String(x),
            mark: i >= l && i <= r ? 'held' : undefined,
          })),
        },
        {
          kind: 'array',
          id: 'prefix',
          label: 'prefix: tổng mọi số đứng trước vạch',
          cells: prefix.map((x, i) => ({
            key: `prefix${i}`,
            text: String(x),
            mark: !empty && (i === l || i === r + 1) ? 'now' : undefined,
          })),
          pointers: empty
            ? []
            : [
                { index: l, label: 'l' },
                { index: r + 1, label: 'r + 1' },
              ],
        },
      ],
    },
    note: empty
      ? 'Mảng rỗng: prefix chỉ có một số 0, và chưa có đoạn nào để hỏi.'
      : `Tổng đoạn [${l}, ${r}] = prefix[${r + 1}] - prefix[${l}] = ${prefix[r + 1]} - ${minus(prefix[l]!)} = ${total}.`,
    vars: empty ? {} : { 'Tổng đoạn': total, 'Số phép trừ': 1, 'Cộng từng số thì cần': r - l + 1 },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số, cách nhau bằng dấu phẩy' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '3, 1, 4, 1, 5, 9', l: '1', r: '3' } },
    { label: 'Ca đặc biệt: có số âm', values: { nums: '4, -2, -2, 5', l: '0', r: '2' } },
  ],
  range: {
    row: 'nums',
    start: { id: 'l', label: 'Mép trái', hint: '' },
    end: { id: 'r', label: 'Mép phải', hint: '' },
    size: (values) => read(values).length,
  },
  show,
} satisfies DirectViz as DirectViz;
