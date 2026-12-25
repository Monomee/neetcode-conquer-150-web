import { readInts } from './core/input';
import type { Cell, Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 5);
  const result: Frame[] = [];
  const stack: Cell[] = [];

  const push = (note: string, line: string, at?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: 'nums',
            cells: nums.map((x, i) => ({ key: `nums${i}`, text: String(x), mark: i === at ? 'now' : undefined })),
          },
          {
            kind: 'stack',
            id: 'calls',
            label: 'Call stack',
            room: nums.length + 1,
            items: stack.map((item, level) => ({ ...item, mark: level === stack.length - 1 ? 'now' : 'held' })),
          },
        ],
      },
      note,
      line,
      vars: { 'Lời gọi đang chờ': stack.length, ...vars },
    });

  const sum = (i: number): number => {
    const call: Cell = { key: `call${i}`, text: `Sum(${i})` };
    stack.push(call);
    if (i === nums.length) {
      push(`Sum(${i}): hết mảng rồi. Đây là trường hợp dừng, trả về 0 ngay mà không gọi tiếp.`, 'base');
      stack.pop();
      return 0;
    }
    call.text = `Sum(${i}): ${nums[i]} + ?`;
    push(`Sum(${i}) cần tổng của phần còn lại, nên gọi Sum(${i + 1}) và đứng chờ. Khung của nó nằm lại trong stack.`, 'call', i);
    const rest = sum(i + 1);
    call.text = `Sum(${i}): ${nums[i]} + ${rest}`;
    push(`Sum(${i + 1}) trả về ${rest}. Sum(${i}) chạy tiếp: ${nums[i]} + ${rest} = ${nums[i]! + rest}, rồi trả về.`, 'return', i);
    stack.pop();
    return nums[i]! + rest;
  };
  const total = sum(0);
  push(`Mọi khung đã gỡ xuống. Kết quả là ${total}.`, 'return', undefined, { 'Trả về': total });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'recursion', region: 'sum' },
  inputs: [{ id: 'nums', label: 'Mảng nums', hint: 'Tối đa 5 số' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '3, 1, 4, 2' } },
    { label: 'Ca đặc biệt: mảng rỗng', values: { nums: '' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
