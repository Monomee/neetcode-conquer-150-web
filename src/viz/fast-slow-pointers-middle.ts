import { readInts } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 7);
  const n = nums.length;
  const result: Frame[] = [];
  let slow = 0;
  let fast = 0; // n là null

  const push = (note: string, line: string, vars: Frame['vars'] = {}) => {
    const done = line === 'done';
    const name = (i: number) =>
      [slow === i && 'slow', fast === i && !done && 'fast'].filter(Boolean).join(', ') || undefined;
    result.push({
      view: {
        rows: [
          {
            kind: 'graph',
            id: 'list',
            label: 'Danh sách',
            columns: n + 1,
            rows: 1.2,
            nodes: [
              ...nums.map((num, i) => ({
                key: `node${i}`,
                text: String(num),
                x: i,
                y: 0.5,
                mark: done && i === slow ? ('done' as const) : i === fast ? ('now' as const) : i === slow ? ('held' as const) : undefined,
                note: name(i),
              })),
              { key: 'null', text: 'null', x: n, y: 0.5, plain: true, note: name(n) },
            ],
            edges: nums.map((_, i) => ({ key: `edge${i}`, from: `node${i}`, to: i < n - 1 ? `node${i + 1}` : 'null' })),
          },
        ],
      },
      note,
      line,
      vars,
    });
  };

  push(n === 0 ? 'Danh sách rỗng: head là null, nên slow và fast cũng là null.' : 'slow và fast cùng bắt đầu ở nút đầu tiên.', 'init');
  while (fast < n && fast + 1 < n) {
    slow += 1;
    fast += 2;
    push(
      fast === n
        ? 'fast đi 2 nút và rơi đúng vào null. slow đi 1 nút.'
        : `fast đi 2 nút, slow đi 1 nút. slow đã đi được ${slow}, fast được ${fast}, luôn gấp đôi.`,
      'move',
    );
  }
  push(
    n === 0
      ? 'Vòng lặp không chạy lần nào. Trả về null.'
      : `${fast === n ? 'fast là null' : 'fast.next là null'} nên dừng. fast đi hết danh sách thì slow ở đúng giữa: nút ${nums[slow]}.${
          n % 2 === 0 ? ' Số nút chẵn thì có hai nút giữa, cách này cho nút thứ hai.' : ''
        }`,
    'done',
    { 'Trả về': nums[slow] ?? 'null' },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'fast-slow-pointers', region: 'middle' },
  inputs: [{ id: 'nums', label: 'Danh sách', hint: 'Tối đa 7 số' }],
  presets: [
    { label: 'Dữ liệu mẫu: 5 nút', values: { nums: '1, 2, 3, 4, 5' } },
    { label: 'Ca đặc biệt: số nút chẵn', values: { nums: '1, 2, 3, 4, 5, 6' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
