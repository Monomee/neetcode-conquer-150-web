import { InputError, readInt, readInts } from './core/input';
import type { ArrayRow, Frame, Mark, StepsViz, Values } from './core/types';

export function read(values: Values) {
  const nums = readInts(values, 'nums', 8);
  const target = readInt(values, 'target');
  if (target < 1) throw new InputError('target', 'target phải lớn hơn 0, vì đoạn rỗng đã có tổng bằng 0.');
  return { nums, target };
}

type Span = { from: number; to: number };
const length = ({ from, to }: Span) => to - from + 1;

/** Thử mọi đoạn, để đối chiếu khi mảng có số âm. */
function shortest(nums: number[], target: number): Span | undefined {
  let best: Span | undefined;
  nums.forEach((_, from) => {
    let sum = 0;
    for (let to = from; to < nums.length; to++) {
      sum += nums[to]!;
      if (sum >= target && (!best || length({ from, to }) < length(best))) best = { from, to };
    }
  });
  return best;
}

function frames(values: Values): Frame[] {
  const { nums, target } = read(values);
  const result: Frame[] = [];
  let l = 0;
  let sum = 0;
  let best: Span | undefined;

  const row = (span: Span | undefined, window: Mark | undefined, cell: (i: number) => Mark | undefined): ArrayRow => ({
    kind: 'array',
    id: 'nums',
    label: `nums, target = ${target}`,
    cells: nums.map((x, i) => ({ key: `nums${i}`, text: String(x), mark: cell(i) })),
    window: span && { ...span, mark: window },
  });
  const push = (note: string, line: string, r: number, now?: number) =>
    result.push({
      view: {
        rows: [
          row({ from: l, to: r }, sum >= target ? 'done' : undefined, (i) =>
            i === now ? 'now' : i < l ? 'out' : i <= r ? 'held' : undefined,
          ),
        ],
      },
      note,
      line,
      vars: { sum, best: best ? length(best) : 'chưa có' },
    });

  push(
    nums.length === 0
      ? 'Mảng rỗng nên không có đoạn nào.'
      : `Cần đoạn ngắn nhất có tổng từ ${target} trở lên. Cửa sổ đang rỗng, sum = 0.`,
    'init',
    -1,
  );
  nums.forEach((x, r) => {
    sum += x;
    push(
      sum >= target
        ? `Mở rộng, thêm ${x}: sum = ${sum}, đã đủ ${target}. Giờ thử co mép trái.`
        : `Mở rộng, thêm ${x}: sum = ${sum}, còn thiếu ${target - sum}. Co lại chỉ thiếu thêm, nên đi tiếp.`,
      'grow',
      r,
      r,
    );
    while (sum >= target) {
      const span = { from: l, to: r };
      const old = best;
      if (!old || length(span) < length(old)) best = span;
      push(
        !old
          ? `Đoạn này đủ, dài ${length(span)}: ghi best = ${length(span)}.`
          : best === span
            ? `Đoạn này đủ và chỉ dài ${length(span)}, ngắn hơn ${length(old)}: ghi best = ${length(span)}.`
            : `Đoạn này đủ nhưng dài ${length(span)}, không ngắn hơn ${length(old)}: giữ nguyên best.`,
        'record',
        r,
      );
      const gone = nums[l]!;
      sum -= gone;
      l++;
      push(
        `Co lại, bỏ ${gone}: sum = ${sum}, ${sum >= target ? 'vẫn đủ nên xét tiếp' : `thiếu ${target - sum} nên dừng co`}.`,
        'shrink',
        r,
      );
    }
  });

  const truth = shortest(nums, target);
  const wrong = truth && (!best || length(truth) < length(best));
  const span = wrong ? truth : best;
  const returned = best ? length(best) : 0;
  result.push({
    view: {
      rows: [
        row(span, wrong ? 'wrong' : 'done', (i) =>
          span && i >= span.from && i <= span.to ? (wrong ? 'held' : 'done') : 'out',
        ),
      ],
    },
    note: wrong
      ? `Trả về ${returned}, nhưng sai: khung đỏ là đoạn dài ${length(truth)} có tổng đủ ${target}. Số âm làm thuật toán bỏ sót nó.`
      : best
        ? `Hết mảng. Đoạn ngắn nhất dài ${returned}, trả về ${returned}.`
        : 'Hết mảng mà chưa lần nào đủ: trả về 0.',
    line: 'done',
    vars: { 'Trả về': returned, ...(wrong && { 'Đáp án đúng': length(truth) }) },
  });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'sliding-window-variable', region: 'min-length' },
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số' },
    { id: 'target', label: 'target', hint: 'Lớn hơn 0' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '2, 3, 1, 2, 4, 3', target: '7' } },
    { label: 'Ca đặc biệt: không đoạn nào đủ', values: { nums: '1, 2, 1', target: '9' } },
    { label: 'Có số âm: ra kết quả sai', values: { nums: '3, -5, 4, 1', target: '5' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
