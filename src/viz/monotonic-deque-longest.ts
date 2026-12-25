import { InputError, readInt, readInts } from './core/input';
import type { ArrayRow, Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  const limit = readInt(values, 'limit');
  if (limit < 0) throw new InputError('limit', 'limit không được âm.');
  const result: Frame[] = [];
  const max: number[] = [];
  const min: number[] = [];
  let l = 0;
  let best = 0;

  const dequeRow = (id: string, label: string, deque: number[]): ArrayRow => ({
    kind: 'array',
    id,
    label,
    indexes: nums.map((_, at) => (deque[at] === undefined ? '' : `vt ${deque[at]}`)),
    cells: nums.map((_, at) => {
      const i = deque[at];
      return i === undefined ? null : { key: `${id}${i}`, text: String(nums[i]), mark: at === 0 ? 'now' : 'held', from: `nums${i}` };
    }),
  });
  const push = (note: string, line: string, r: number, vars: Frame['vars'] = {}) => {
    const wrong = max.length > 0 && nums[max[0]!]! - nums[min[0]!]! > limit;
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: `nums, limit = ${limit}`,
            cells: nums.map((x, i) => ({ key: `nums${i}`, text: String(x), mark: i < l ? 'out' : i <= r ? 'held' : undefined })),
            window: r < l ? undefined : { from: l, to: r, mark: wrong ? 'wrong' : 'done' },
          },
          dequeRow('max', 'max: lớn nhất ở đầu', max),
          dequeRow('min', 'min: nhỏ nhất ở đầu', min),
        ],
      },
      note,
      line,
      vars: { best, ...vars },
    });
  };

  push(nums.length ? 'Một deque canh số lớn nhất, một deque canh số nhỏ nhất của cùng một cửa sổ.' : 'Mảng rỗng nên không có đoạn nào.', 'init', -1);
  nums.forEach((x, r) => {
    const lost = [0, 0];
    while (max.length && nums[max.at(-1)!]! <= x) (max.pop(), lost[0]!++);
    max.push(r);
    while (min.length && nums[min.at(-1)!]! >= x) (min.pop(), lost[1]!++);
    min.push(r);
    const [high, low] = [nums[max[0]!]!, nums[min[0]!]!];
    push(
      `Thêm ${x}. Deque max loại ${lost[0]} số, deque min loại ${lost[1]} số. Chênh lệch ${high} - ${low} = ${high - low}, ${
        high - low > limit ? `vượt ${limit}` : `không quá ${limit}`
      }.`,
      'add',
      r,
    );
    while (nums[max[0]!]! - nums[min[0]!]! > limit) {
      const expired = [max[0] === l && 'max', min[0] === l && 'min'].filter(Boolean);
      if (max[0] === l) max.shift();
      if (min[0] === l) min.shift();
      const gone = nums[l]!;
      l++;
      push(
        expired.length
          ? `Co mép trái, bỏ ${gone}. Nó đang ở đầu deque ${expired.join(' và ')} nên bị lấy ra luôn.`
          : `Co mép trái, bỏ ${gone}. Nó đã thua và rời cả hai deque từ trước.`,
        expired.length ? 'expire' : 'shrink',
        r,
      );
    }
    const size = r - l + 1;
    if (size > best) {
      best = size;
      push(`Cửa sổ hợp lệ, dài ${size}: ghi best = ${size}.`, 'record', r);
    }
  });
  push(`Đoạn dài nhất có chênh lệch không quá ${limit} dài ${best}.`, 'done', nums.length - 1, { 'Trả về': best });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'monotonic-deque', region: 'longest' },
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số' },
    { id: 'limit', label: 'limit', hint: 'Không âm' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '8, 2, 4, 7, 5, 6', limit: '4' } },
    { label: 'Ca đặc biệt: limit = 0', values: { nums: '3, 3, 5, 5, 5', limit: '0' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
