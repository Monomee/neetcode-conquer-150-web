import { readWord } from './core/input';
import type { Cell, Frame, StepsViz, Values } from './core/types';

const MOST = 5;

function frames(values: Values): Frame[] {
  const s = readWord(values, 's', MOST);
  const t = readWord(values, 't', MOST);
  const dp: (number | undefined)[][] = Array.from({ length: s.length + 1 }, (_, i) => Array.from({ length: t.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : undefined)));
  const result: Frame[] = [];
  const push = (note: string, line: string, at?: [number, number], from: [number, number][] = [], vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'grid',
            id: 'dp',
            label: 'dp: phải xóa ít nhất mấy ký tự',
            rowNames: ['""', ...s],
            colNames: ['""', ...t],
            cells: dp.map((row, i) =>
              row.map((x, j): Cell | null =>
                x === undefined
                  ? null
                  : { key: `d${i}-${j}`, text: String(x), mark: at?.[0] === i && at[1] === j ? (line === 'done' ? 'done' : 'now') : from.some(([a, b]) => a === i && b === j) ? 'held' : undefined },
              ),
            ),
          },
        ],
      },
      note,
      line,
      vars: at ? { i: at[0], j: at[1], ...vars } : vars,
    });

  push('Hàng 0 và cột 0: chuỗi kia rỗng nên phải xóa hết chuỗi này.', 'border');
  s.forEach((a, y) =>
    t.forEach((b, x) => {
      const [i, j] = [y + 1, x + 1];
      if (a === b) {
        dp[i]![j] = dp[y]![x]!;
        push(`"${a}" khớp "${b}": giữ cả hai, không xóa gì. Chép số ${dp[i]![j]} ở ô chéo.`, 'match', [i, j], [[y, x]]);
      } else {
        const [up, left] = [dp[y]![j]!, dp[i]![x]!];
        dp[i]![j] = 1 + Math.min(up, left);
        push(`"${a}" khác "${b}": xóa "${a}" thì còn ${up}, xóa "${b}" thì còn ${left}. Lấy số nhỏ hơn, cộng 1.`, 'drop', [i, j], [[y, j], [i, x]]);
      }
    }),
  );
  const answer = dp[s.length]![t.length]!;
  push(`Góc dưới phải là đáp án: xóa ít nhất ${answer} ký tự.`, 'done', [s.length, t.length], [], { 'Trả về': answer });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'lcs', region: 'delete' },
  inputs: [
    { id: 's', label: 's', hint: `Tối đa ${MOST} ký tự` },
    { id: 't', label: 't', hint: `Tối đa ${MOST} ký tự` },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { s: 'sea', t: 'eat' } },
    { label: 'Ca đặc biệt: không giống chữ nào', values: { s: 'ab', t: 'cd' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
