import { InputError, readInt } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

const MOST = 8;

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  if (n < 2 || n > MOST) throw new InputError('n', `n nằm trong khoảng 2 đến ${MOST}.`);
  const dp = Array<number>(n + 1).fill(0);
  const result: Frame[] = [];
  const push = (note: string, line: string, at?: { i: number; j: number; rest: number }, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'dp',
            label: 'dp[i]: tích lớn nhất khi phải tách i',
            cells: dp.map((x, i) => ({
              key: `dp${i}`,
              text: String(x),
              mark: line === 'done' && i === n ? 'done' : i === at?.i ? 'now' : at && i === at.i - at.j ? 'held' : undefined,
            })),
          },
          {
            kind: 'array',
            id: 'split',
            label: at ? `Tách ${at.i} thành ${at.j} và ${at.i - at.j}` : 'Đang tách',
            indexes: ['j', 'rest'],
            cells: at ? [{ key: 'j', text: String(at.j), mark: 'now' }, { key: 'rest', text: String(at.rest), mark: 'held' }] : [null, null],
          },
        ],
      },
      note,
      line,
      vars,
    });

  push('dp[0] và dp[1] để 0, vì không tách được thành hai số dương.', 'start');
  for (let i = 2; i <= n; i++) {
    for (let j = 1; j < i; j++) {
      const left = i - j;
      const rest = Math.max(left, dp[left]!);
      const product = j * rest;
      const better = product > dp[i]!;
      const before = dp[i]!;
      dp[i] = Math.max(before, product);
      push(
        `Phần ${left}: để nguyên được ${left}, tách tiếp được ${dp[left]}, lấy ${rest}. ${j} × ${rest} = ${product}, ${better ? `ghi vào dp[${i}]` : `không hơn ${before}`}.`,
        'try',
        { i, j, rest },
      );
    }
  }
  push(`Đáp án nằm ở ô cuối: dp[${n}] = ${dp[n]}.`, 'done', undefined, { 'Trả về': dp[n]! });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'dp-1d', region: 'break' },
  inputs: [{ id: 'n', label: 'n', hint: `Từ 2 đến ${MOST}` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { n: '6' } },
    { label: 'Ca đặc biệt: n = 2', values: { n: '2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
