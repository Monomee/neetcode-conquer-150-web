import { InputError } from './core/input';
import type { DirectViz, Frame, Values } from './core/types';
import { read as readAny } from './sliding-window-variable';

function read(values: Values) {
  const data = readAny(values);
  if (data.nums.some((x) => x < 0)) {
    throw new InputError('nums', 'Hình này chỉ dùng số không âm. Số âm có ở mục Lỗi hay gặp.');
  }
  return data;
}

function show(values: Values): Frame {
  const { nums, target } = read(values);
  const l = Number(values.l);
  const r = Number(values.r);
  const sum = nums.slice(l, r + 1).reduce((a, b) => a + b, 0);
  const enough = sum >= target;
  const empty = nums.length === 0;

  return {
    view: {
      rows: [
        {
          kind: 'array',
          id: 'nums',
          label: `nums, target = ${target}`,
          cells: nums.map((x, i) => ({
            key: `nums${i}`,
            text: String(x),
            mark: i >= l && i <= r ? 'held' : undefined,
          })),
          pointers: empty
            ? []
            : l === r
              ? [{ index: l, label: 'l, r' }]
              : [
                  { index: l, label: 'l' },
                  { index: r, label: 'r' },
                ],
          window: empty ? undefined : { from: l, to: r, mark: enough ? 'done' : 'wrong' },
        },
      ],
    },
    note: empty
      ? 'Mảng rỗng nên không có đoạn nào để kéo.'
      : enough
        ? `Hợp lệ: tổng ${sum}, đủ ${target}. Co mép trái xem còn ngắn hơn được không.`
        : `Vi phạm: tổng ${sum}, còn thiếu ${target - sum}. ${
            r < nums.length - 1
              ? 'Mở mép phải ra thêm.'
              : 'Mép phải đã ở cuối mảng, mà co lại chỉ thiếu thêm, nên đi tiếp không còn đoạn nào đủ nữa.'
          }`,
    vars: empty ? {} : { 'Trạng thái': enough ? 'hợp lệ' : 'vi phạm', sum, 'Số phần tử': r - l + 1 },
  };
}

export default {
  kind: 'direct',
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số không âm' },
    { id: 'target', label: 'target', hint: 'Lớn hơn 0' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '2, 3, 1, 2, 4, 3', target: '7', l: '0', r: '1' } },
    { label: 'Ca đặc biệt: một số là đủ', values: { nums: '1, 1, 9, 1', target: '8', l: '0', r: '3' } },
  ],
  range: {
    row: 'nums',
    start: { id: 'l', label: 'Mép trái', hint: '' },
    end: { id: 'r', label: 'Mép phải', hint: '' },
    size: (values) => read(values).nums.length,
  },
  show,
} satisfies DirectViz as DirectViz;
