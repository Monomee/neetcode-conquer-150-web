import { InputError, readInts } from './core/input';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function read(values: Values) {
  const nums = readInts(values, 'nums', 8);
  if (nums.some((x) => x < 0)) throw new InputError('nums', 'Đừng dùng số âm, vì số ở đây là chiều cao của cột.');
  if (new Set(nums).size < nums.length) throw new InputError('nums', 'Các số phải khác nhau. Mục Lỗi hay gặp nói về số trùng.');
  const asked = readInts(values, 'asked', 8);
  const stranger = asked.find((x) => !nums.includes(x));
  if (stranger !== undefined) throw new InputError('asked', `${stranger} không có trong mảng nums.`);
  return { nums, asked };
}

function frames(values: Values): Frame[] {
  const { nums, asked } = read(values);
  const result: Frame[] = [];
  const stack: number[] = []; // vị trí trong nums, để biết vẽ cột nào
  const next = new Map<number, number>(); // vị trí → vị trí của số lớn hơn kế tiếp
  let pushes = 0;
  let pops = 0;
  let finished = false;

  const push = (note: string, line: string, current?: number, extra = {}) => {
    const mark = (i: number): Mark | undefined => {
      if (i === current) return 'now';
      if (next.has(i)) return 'done';
      if (stack.includes(i)) return finished ? 'out' : 'held';
      return undefined;
    };
    result.push({
      view: {
        rows: [
          {
            kind: 'bars',
            id: 'nums',
            label: 'nums',
            bars: nums.map((value, i) => ({ key: `nums${i}`, value, mark: mark(i) })),
            arrows: [...next].map(([from, to]) => ({ from, to })),
          },
          {
            kind: 'array',
            id: 'next',
            label: 'Số lớn hơn kế tiếp',
            cells: nums.map((_, i) => {
              const at = next.get(i);
              if (at !== undefined) return { key: `next${i}`, text: String(nums[at]), mark: 'done', from: `nums${at}` };
              return finished ? { key: `next${i}`, text: '-1' } : null;
            }),
          },
          {
            kind: 'array',
            id: 'stack',
            label: 'stack: đáy bên trái, đỉnh bên phải',
            cells: nums.map((_, level) => {
              const i = stack[level];
              return i === undefined
                ? null
                : { key: `stack${i}`, text: String(nums[i]), mark: 'held', from: `nums${i}` };
            }),
          },
        ],
      },
      note,
      line,
      vars: { 'Số lần Push': pushes, 'Số lần Pop': pops, ...extra },
    });
  };

  push(
    nums.length === 0
      ? 'Mảng rỗng nên không có số nào để xét.'
      : 'Stack giữ những số chưa tìm được số lớn hơn mình. Lúc đầu chưa có số nào.',
    'init',
  );
  nums.forEach((x, i) => {
    while (stack.length > 0 && nums[stack.at(-1)!]! < x) {
      const top = stack.pop()!;
      pops++;
      next.set(top, i);
      push(
        `${x} lớn hơn ${nums[top]} ở đỉnh, và là số đầu tiên như vậy ở bên phải. Ghi đáp án cho ${nums[top]} rồi Pop nó ra.`,
        'pop',
        i,
      );
    }
    const top = stack.at(-1);
    stack.push(i);
    pushes++;
    push(
      top === undefined
        ? `Stack rỗng: Push ${x}. Nó bắt đầu chờ một số lớn hơn.`
        : `Đỉnh là ${nums[top]}, lớn hơn ${x}, nên ${x} chưa phải đáp án của nó. Push ${x} lên trên để cùng chờ.`,
      'push',
      i,
    );
  });

  finished = true;
  if (nums.length > 0) {
    push(
      `Hết mảng. Còn lại trong stack: ${stack.map((i) => nums[i]).join(', ')}. Bên phải không có số nào lớn hơn, đáp án là -1.`,
      'rest',
    );
  }
  const answers = asked.map((x) => nums[next.get(nums.indexOf(x)) ?? -1] ?? -1).join(', ');
  push(
    asked.length === 0
      ? 'Không có câu hỏi nào: trả về mảng rỗng.'
      : `Hỏi ${asked.join(', ')}: chỉ việc tra bảng, được ${answers}.`,
    'answer',
    undefined,
    { 'Kết quả': answers },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'monotonic-stack', region: 'next-greater' },
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số khác nhau, không âm' },
    { id: 'asked', label: 'Hỏi các số', hint: 'Lấy từ mảng nums' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '5, 3, 1, 4, 2, 7', asked: '3, 2, 7' } },
    { label: 'Ca đặc biệt: giảm dần', values: { nums: '6, 5, 3, 2', asked: '5' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
