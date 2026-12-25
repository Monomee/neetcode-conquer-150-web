import { InputError, readInts } from './core/input';
import { pointersAt } from './core/pointers';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function read(values: Values) {
  const nums = readInts(values, 'nums', 8);
  if (nums.some((x) => x < 0)) throw new InputError('nums', 'Đừng dùng số âm, vì số ở đây là chiều cao của cột.');
  const top = nums.indexOf(Math.max(...nums));
  const mountain = nums.every((x, i) => i === 0 || (i <= top ? nums[i - 1]! < x : nums[i - 1]! > x));
  if (nums.length < 3 || top === 0 || top === nums.length - 1 || !mountain) {
    throw new InputError('nums', 'Cần ít nhất 3 số, tăng dần tới đỉnh rồi giảm dần. Ví dụ: 1, 4, 6, 3.');
  }
  return nums;
}

function frames(values: Values): Frame[] {
  const nums = read(values);
  const result: Frame[] = [];
  let l = 0;
  let r = nums.length - 1;

  const push = (note: string, line: string, mid?: number, vars: Frame['vars'] = {}) => {
    const mark = (i: number): Mark | undefined =>
      line === 'done' && i === l ? 'done' : i === mid || (mid !== undefined && i === mid + 1) ? 'now' : i < l || i > r ? 'out' : undefined;
    result.push({
      view: {
        rows: [
          {
            kind: 'bars',
            id: 'bars',
            label: 'Độ cao',
            bars: nums.map((value, i) => ({ key: `bar${i}`, value, mark: mark(i) })),
            arrows: [],
          },
          {
            kind: 'array',
            id: 'a',
            label: 'a',
            cells: nums.map((x, i) => ({ key: `a${i}`, text: String(x), mark: mark(i) })),
            pointers: pointersAt({ l, mid, r }),
          },
        ],
      },
      note,
      line,
      vars: { l, r, ...vars },
    });
  };

  push('Mảng không sắp xếp, nhưng đứng ở đâu cũng biết đỉnh nằm phía nào: chỉ cần nhìn số bên cạnh.', 'init');
  while (l < r) {
    const mid = l + Math.floor((r - l) / 2);
    const [x, y] = [nums[mid]!, nums[mid + 1]!];
    push(`So a[${mid}] = ${x} với số ngay bên phải, a[${mid + 1}] = ${y}.`, 'mid', mid);
    if (x > y) {
      r = mid;
      push(`${x} > ${y}: đang ở sườn xuống. Đỉnh là ${mid} hoặc nằm bên trái.`, 'down', mid);
    } else {
      l = mid + 1;
      push(`${x} < ${y}: đang ở sườn lên. Đỉnh nằm bên phải, ${mid} chắc chắn không phải.`, 'up', mid);
    }
  }
  push(`l gặp r ở ${l}: đỉnh cao ${nums[l]}.`, 'done', undefined, { 'Trả về': l });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'rotated-array', region: 'peak' },
  inputs: [{ id: 'nums', label: 'Mảng a', hint: '3 đến 8 số, tăng rồi giảm' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '1, 3, 5, 8, 9, 6, 2' } },
    { label: 'Ca đặc biệt: đỉnh sát đầu', values: { nums: '4, 9, 7, 5, 3, 1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
