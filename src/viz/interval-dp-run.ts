import type { Cell, Frame, StepsViz, Values } from './core/types';
import { nameOf, readSizes, sizesInput, spanOf } from './interval-dp';

function frames(values: Values): Frame[] {
  const sizes = readSizes(values);
  const n = sizes.length - 1;
  const names = Array.from({ length: n }, (_, i) => nameOf(i));
  const dp: (number | undefined)[][] = names.map((_, i) => names.map((_, j) => (i === j ? 0 : undefined)));
  const result: Frame[] = [];
  const push = (note: string, line: string, at?: { l: number; r: number; cut?: number }, vars: Frame['vars'] = {}) => {
    const { l = -1, r = -1, cut } = at ?? {};
    result.push({
      view: {
        rows: [
          { kind: 'array', id: 'chain', label: 'Các ma trận, số hàng x số cột', indexes: names, cells: names.map((_, i) => ({ key: `m${i}`, text: `${sizes[i]}x${sizes[i + 1]}`, mark: cut === undefined ? undefined : i < l || i > r ? 'out' : i <= cut ? 'held' : 'done' })) },
          {
            kind: 'grid',
            id: 'dp',
            label: 'dp, điền theo đường chéo',
            rowNames: names,
            colNames: names,
            cells: dp.map((row, i) =>
              row.map((x, j): Cell | null =>
                x === undefined ? null : { key: `d${i}-${j}`, text: String(x), mark: i === l && j === r ? (line === 'done' ? 'done' : 'now') : cut !== undefined && i === l && j === cut ? 'held' : cut !== undefined && i === cut + 1 && j === r ? 'done' : undefined },
              ),
            ),
          },
        ],
      },
      note,
      line,
      vars,
    });
  };

  push('Đường chéo chính: đoạn chỉ có một ma trận thì không phải nhân gì.', 'start');
  for (let length = 2; length <= n; length++) {
    for (let l = 0; l + length <= n; l++) {
      const r = l + length - 1;
      for (let cut = l; cut < r; cut++) {
        const last = sizes[l]! * sizes[cut + 1]! * sizes[r + 1]!;
        const cost = dp[l]![cut]! + dp[cut + 1]![r]! + last;
        const before = dp[l]![r];
        dp[l]![r] = Math.min(before ?? Infinity, cost);
        push(
          `Đoạn ${spanOf(l, r)}, nhân cuối ${spanOf(l, cut)} với ${spanOf(cut + 1, r)}: ${dp[l]![cut]} + ${dp[cut + 1]![r]} + ${last} = ${cost}. ${before === undefined ? 'Cách đầu tiên, ghi lại' : cost < before ? `Rẻ hơn ${before}, ghi đè` : `Không rẻ hơn ${before}`}.`,
          'cut',
          { l, r, cut },
          { length, cut },
        );
      }
    }
  }
  const answer = dp[0]![n - 1]!;
  push(`Góc trên phải là cả dãy: ít nhất ${answer} phép nhân.`, 'done', { l: 0, r: n - 1 }, { 'Trả về': answer });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'interval-dp', region: 'chain' },
  inputs: [sizesInput],
  presets: [
    { label: 'Dữ liệu mẫu', values: { sizes: '2, 9, 1, 8, 3' } },
    { label: 'Ca đặc biệt: một ma trận', values: { sizes: '4, 7' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
