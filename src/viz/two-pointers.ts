import { readSorted } from './core/input';
import type { Cell, Frame, Mark, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readSorted(values, 'nums', 8);
  const result: Frame[] = [];
  const squares: (Cell | null)[] = nums.map(() => null);
  const used = new Set<number>();
  let l = 0;
  let r = nums.length - 1;
  let write = r;

  const push = (note: string, line: string, looking = false, written = -1) => {
    const open = l <= r;
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: 'nums',
            cells: nums.map((x, i) => {
              const mark: Mark | undefined = used.has(i)
                ? 'out'
                : looking && (i === l || i === r)
                  ? 'now'
                  : undefined;
              return { key: `nums${i}`, text: String(x), mark };
            }),
            pointers: open
              ? [
                  { index: l, label: 'l' },
                  { index: r, label: 'r' },
                ]
              : [],
          },
          {
            kind: 'array',
            id: 'result',
            label: 'result, ghi từ cuối về đầu',
            cells: squares.map((cell, i) => cell && { ...cell, mark: i === written ? 'now' : 'done' }),
          },
        ],
      },
      note,
      line,
      vars: open ? { l, r, 'Còn lại': r - l + 1 } : { 'Còn lại': 0 },
    });
  };

  push(
    nums.length === 0
      ? 'Mảng rỗng nên không có gì để làm.'
      : 'Đặt l ở đầu, r ở cuối. Số có bình phương lớn nhất luôn nằm ở một trong hai đầu.',
    'init',
  );
  while (l <= r) {
    const [a, b] = [nums[l]!, nums[r]!];
    const left = a * a > b * b;
    push(
      l === r
        ? `l và r gặp nhau ở số cuối cùng là ${a}. Nó vẫn cần được xét.`
        : `So hai đầu: ${a} bình phương là ${a * a}, ${b} bình phương là ${b * b}. ${
            left ? 'Bên trái lớn hơn.' : a * a === b * b ? 'Bằng nhau, lấy bên nào cũng được.' : 'Bên phải lớn hơn.'
          }`,
      'compare',
      true,
    );
    const from = left ? l : r;
    const x = nums[from]!;
    const at = write--;
    squares[at] = { key: `square${from}`, text: String(x * x), from: `nums${from}` };
    used.add(from);
    if (left) l++;
    else r--;
    push(
      l > r
        ? `Ghi ${x * x} vào ô ${at}. Không còn số nào.`
        : `Ghi ${x * x} vào ô ${at} rồi loại ${x}: mọi số còn lại đều không có bình phương lớn hơn ${x * x}.`,
      left ? 'take-left' : 'take-right',
      false,
      at,
    );
  }
  if (nums.length > 0) push(`Xong sau ${nums.length} lượt, mỗi số chỉ được ghi đúng một lần.`, 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'two-pointers', region: 'squares' },
  inputs: [{ id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số, xếp tăng dần' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '-7, -2, 0, 3, 5' } },
    { label: 'Ca đặc biệt: toàn số âm', values: { nums: '-6, -4, -1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
