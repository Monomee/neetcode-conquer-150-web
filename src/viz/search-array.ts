import { readInt, readSorted } from './core/input';
import { pointersAt } from './core/pointers';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readSorted(values, 'nums', 8);
  const target = readInt(values, 'target');
  const result: Frame[] = [];
  let l = 0;
  let r = nums.length;
  let looks = 0;

  const push = (note: string, line: string, mid?: number, vars: Frame['vars'] = {}) => {
    const done = line === 'done';
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: `nums, target = ${target}`,
            cells: nums.map((x, i) => {
              const mark: Mark | undefined =
                i === mid ? 'now' : done && i === l ? 'done' : i < l || i > r ? 'out' : undefined;
              return { key: `nums${i}`, text: String(x), mark };
            }),
            pointers: pointersAt({ l, mid, r }),
          },
        ],
      },
      note,
      line,
      vars: { 'Số lần nhìn': looks, ...vars },
    });
  };

  push(
    nums.length === 0
      ? 'Mảng rỗng: chỉ có một đáp án là vị trí 0.'
      : `Tìm vị trí đầu tiên có số từ ${target} trở lên. Đáp án nằm đâu đó từ 0 tới ${r}, và ${r} nghĩa là không có số nào đủ lớn.`,
    'init',
  );
  while (l < r) {
    const mid = l + Math.floor((r - l) / 2);
    looks++;
    push(`Nhìn vào giữa đoạn [${l}, ${r}]: nums[${mid}] = ${nums[mid]}.`, 'mid', mid);
    if (nums[mid]! >= target) {
      r = mid;
      push(
        `${nums[mid]} đã đủ lớn. Đáp án là ${mid} hoặc nằm bên trái, nên bỏ mọi ô bên phải và giữ lại ${mid}.`,
        'left',
        mid,
      );
    } else {
      l = mid + 1;
      push(`${nums[mid]} còn nhỏ hơn ${target}. Mọi ô bên trái cũng vậy, nên bỏ hết, kể cả ${mid}.`, 'right', mid);
    }
  }
  push(
    l === nums.length && nums.length > 0
      ? `l gặp r ở ${l}, ngay sau số cuối: không số nào từ ${target} trở lên. Chèn ${target} vào cuối mảng.`
      : nums.length === 0
        ? 'Chèn vào vị trí 0.'
        : `l gặp r ở ${l}, chỉ còn một đáp án. Đây là số đầu tiên từ ${target} trở lên.`,
    'done',
    undefined,
    { 'Trả về': l, 'Duyệt lần lượt thì nhìn': Math.min(l + 1, nums.length) },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'search-array', region: 'lower-bound' },
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số, xếp tăng dần' },
    { id: 'target', label: 'target', hint: 'Số cần tìm' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '1, 3, 4, 6, 8, 9, 12, 15', target: '9' } },
    { label: 'Có số lặp', values: { nums: '2, 5, 5, 5, 5, 7, 9', target: '5' } },
    { label: 'Ca đặc biệt: lớn hơn mọi số', values: { nums: '1, 3, 4, 6', target: '10' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
