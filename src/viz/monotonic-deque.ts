import { InputError, readInt, readInts } from './core/input';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  if (nums.length === 0) throw new InputError('nums', 'Nhập ít nhất một số.');
  const k = readInt(values, 'k');
  if (k < 1 || k > nums.length) throw new InputError('k', `k phải từ 1 đến ${nums.length}.`);
  const result: Frame[] = [];
  const deque: number[] = []; // vị trí trong nums, giá trị giảm dần
  let l = 0;

  const push = (note: string, line: string, r: number, gone?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: `nums, cửa sổ dài ${k}`,
            cells: nums.map((x, i) => ({
              key: `nums${i}`,
              text: String(x),
              mark: i === r ? 'now' : i < l ? 'out' : deque.includes(i) ? 'held' : undefined,
            })),
            window: { from: l, to: r },
          },
          {
            kind: 'array',
            id: 'deque',
            label: 'deque: đầu bên trái, cuối bên phải',
            indexes: nums.map((_, at) => (deque[at] === undefined ? '' : `vt ${deque[at]}`)),
            cells: nums.map((_, at) => {
              const i = deque[at];
              if (i === undefined) return null;
              const mark: Mark = i === gone ? 'out' : at === 0 && line === 'add' ? 'done' : 'held';
              return { key: `deque${i}`, text: String(nums[i]), mark, from: `nums${i}` };
            }),
          },
        ],
      },
      note,
      line,
      vars,
    });

  push('Deque giữ những số còn cơ hội làm số lớn nhất. Số lớn nhất hiện tại luôn ở đầu.', 'init', -1);
  nums.forEach((x, r) => {
    if (r - k >= 0) {
      const old = deque[0];
      if (old === r - k) {
        push(`Cửa sổ sắp trượt qua vị trí ${old}. Số ${nums[old]} ở đầu đã hết hạn, bỏ ra ở đầu.`, 'expire', r - 1, old);
        deque.shift();
      }
      l = r - k + 1;
    }
    while (deque.length > 0 && nums[deque.at(-1)!]! <= x) {
      const loser = deque.at(-1)!;
      push(
        `${x} vào, đứng sau mà không nhỏ hơn ${nums[loser]}. Chừng nào ${nums[loser]} còn trong cửa sổ thì ${x} cũng còn, nên ${nums[loser]} đã thua: bỏ ra ở cuối.`,
        'lose',
        r,
        loser,
      );
      deque.pop();
    }
    deque.push(r);
    push(
      `Thêm ${x} vào cuối: nó có thể thành lớn nhất khi các số trước nó hết hạn. Lớn nhất bây giờ là ${nums[deque[0]!]}.`,
      'add',
      r,
      undefined,
      r >= k - 1 ? { 'Lớn nhất cửa sổ': nums[deque[0]!]! } : { 'Lớn nhất cửa sổ': 'chưa đủ k số' },
    );
  });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'monotonic-deque', region: 'longest' },
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Từ 1 đến 8 số' },
    { id: 'k', label: 'Độ dài k', hint: 'Không quá số phần tử' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '4, 2, 5, 3, 1, 2, 6', k: '3' } },
    { label: 'Ca đặc biệt: giảm dần', values: { nums: '7, 5, 4, 2, 1', k: '3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
