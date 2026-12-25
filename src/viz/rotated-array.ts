import { pointersAt } from './core/pointers';
import type { DirectViz, Frame, Mark, Values } from './core/types';

const SORTED = [1, 2, 4, 5, 7, 8, 9];
const LAST = SORTED.length - 1;
const STOPS = SORTED.map((_, i) => i);

function show(values: Values): Frame {
  const k = Number(values.k);
  const mid = Number(values.mid);
  const nums = [...SORTED.slice(k), ...SORTED.slice(0, k)];
  const [a, m, b] = [nums[0]!, nums[mid]!, nums[LAST]!];
  const left = a <= m;
  const right = m <= b;
  const mark = (i: number): Mark | undefined =>
    i === mid ? 'now' : (left && i < mid) || (right && i > mid) ? 'held' : undefined;

  return {
    view: {
      rows: [
        {
          kind: 'bars',
          id: 'bars',
          label: 'Xanh là nửa đã sắp xếp',
          bars: nums.map((value, i) => ({ key: `bar${value}`, value, mark: mark(i) })),
          arrows: [],
        },
        {
          kind: 'array',
          id: 'nums',
          label: 'nums',
          cells: nums.map((x, i) => ({ key: `nums${x}`, text: String(x), mark: mark(i) })),
          pointers: pointersAt({ l: 0, mid, r: LAST }),
        },
      ],
    },
    note:
      left && right
        ? `Đầu ${a}, giữa ${m}, cuối ${b} đi lên đều. Không có chỗ gãy nào, cả mảng đã sắp xếp.`
        : left
          ? `Đầu ${a} không lớn hơn giữa ${m}: từ l tới mid không có chỗ gãy. Chỗ gãy nằm bên phải.`
          : `Đầu ${a} lớn hơn giữa ${m}: chỗ gãy nằm bên trái. Vậy từ mid tới r chắc chắn đã sắp xếp.`,
    vars: { 'Đã sắp xếp': left && right ? 'cả hai nửa' : left ? 'nửa trái' : 'nửa phải' },
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'Dữ liệu mẫu', values: { k: '3', mid: '3' } },
    { label: 'Gãy ở bên trái', values: { k: '5', mid: '3' } },
    { label: 'Ca đặc biệt: không xoay', values: { k: '0', mid: '3' } },
  ],
  sliders: [
    { id: 'k', label: 'Xoay', stops: STOPS },
    { id: 'mid', label: 'Đặt', stops: STOPS },
  ],
  show,
} satisfies DirectViz as DirectViz;
