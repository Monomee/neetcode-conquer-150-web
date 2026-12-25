import { InputError, readInt } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

const MOST = 8;

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  if (n < 1 || n > MOST) throw new InputError('n', `n nằm trong khoảng 1 đến ${MOST}.`);
  const dp = Array<number>(n + 1).fill(n + 1);
  dp[0] = 0;
  const result: Frame[] = [];
  const push = (note: string, line: string, c?: number, from?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'dp',
            label: `dp[c]: ít số nhất, ${n + 1} là chưa ghép được`,
            cells: dp.map((x, i) => ({ key: `dp${i}`, text: String(x), mark: line === 'done' && i === n ? 'done' : i === c ? 'now' : i === from ? 'held' : undefined })),
          },
        ],
      },
      note,
      line,
      vars,
    });

  push(`Tổng 0 không cần số nào. Các ô khác ghi ${n + 1}, lớn hơn mọi đáp án thật.`, 'start');
  for (let root = 1; root * root <= n; root++) {
    const square = root * root;
    push(`Mở thêm số ${square}. Duyệt sức chứa từ ${square} trở lên.`, 'item', undefined, undefined, { square });
    for (let c = square; c <= n; c++) {
      const before = dp[c]!;
      const next = dp[c - square]! + 1;
      dp[c] = Math.min(before, next);
      push(
        next < before
          ? `dp[${c}]: thêm một số ${square} vào dp[${c - square}] được ${next}, ít hơn ${before}. Ghi lại.`
          : `dp[${c}]: thêm một số ${square} vào dp[${c - square}] được ${next}, không ít hơn ${before}. Giữ nguyên.`,
        'try',
        c,
        c - square,
        { square },
      );
    }
  }
  push(`Cần ít nhất ${dp[n]} số chính phương để có tổng ${n}.`, 'done', undefined, undefined, { 'Trả về': dp[n]! });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'knapsack-unbounded', region: 'squares' },
  inputs: [{ id: 'n', label: 'n', hint: `Từ 1 đến ${MOST}` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { n: '8' } },
    { label: 'Ca đặc biệt: nhỏ hơn 4', values: { n: '3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
