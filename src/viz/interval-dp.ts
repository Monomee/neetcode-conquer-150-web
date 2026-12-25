import { InputError, readInts } from './core/input';
import type { DirectViz, Frame, Values } from './core/types';

const MOST = 6;

export function readSizes(values: Values): number[] {
  const sizes = readInts(values, 'sizes', MOST);
  if (sizes.length < 2 || sizes.some((x) => x < 1 || x > 20)) throw new InputError('sizes', `Nhập từ 2 đến ${MOST} số, mỗi số từ 1 đến 20.`);
  return sizes;
}
export const sizesInput = { id: 'sizes', label: 'sizes, hai số cạnh nhau là một ma trận', hint: `Tối đa ${MOST} số, từ 1 đến 20` };
export const nameOf = (i: number) => String.fromCharCode(65 + i);
export const spanOf = (l: number, r: number) => Array.from({ length: r - l + 1 }, (_, i) => nameOf(l + i)).join('');

function show(values: Values): Frame {
  const sizes = readSizes(values);
  const n = sizes.length - 1;
  const dp = Array.from({ length: n }, () => Array<number>(n).fill(0));
  const best = Array.from({ length: n }, () => Array<number>(n).fill(0));
  const costOf = (l: number, cut: number, r: number) => dp[l]![cut]! + dp[cut + 1]![r]! + sizes[l]! * sizes[cut + 1]! * sizes[r + 1]!;
  for (let length = 2; length <= n; length++) {
    for (let l = 0; l + length <= n; l++) {
      const r = l + length - 1;
      dp[l]![r] = Infinity;
      for (let cut = l; cut < r; cut++) {
        const cost = costOf(l, cut, r);
        if (cost < dp[l]![r]!) [dp[l]![r], best[l]![r]] = [cost, cut];
      }
    }
  }
  const [row = 0, col = 0] = (values.focus ?? '').split('-').map(Number);
  const l = Math.min(row, n - 1);
  const r = Math.max(l, Math.min(col, n - 1));
  const cut = best[l]![r]!;
  const write = (from: number, to: number): string => {
    if (from === to) return nameOf(from);
    const at = best[from]![to]!;
    const wrap = (a: number, b: number) => (a === b ? nameOf(a) : `(${write(a, b)})`);
    return wrap(from, at) + wrap(at + 1, to);
  };
  const names = Array.from({ length: n }, (_, i) => nameOf(i));
  return {
    view: {
      rows: [
        { kind: 'array', id: 'chain', label: 'Các ma trận, số hàng x số cột', cells: names.map((_, i) => ({ key: `m${i}`, text: `${sizes[i]}x${sizes[i + 1]}`, mark: i < l || i > r ? 'out' : i <= cut || l === r ? 'held' : 'done' })), indexes: names },
        {
          kind: 'grid',
          id: 'dp',
          label: 'Hàng: đầu đoạn. Cột: cuối đoạn',
          rowNames: names,
          colNames: names,
          cells: dp.map((line, i) =>
            line.map((x, j) =>
              j < i ? null : { key: `d${i}-${j}`, text: String(x), mark: i === l && j === r ? 'now' : l < r && i === l && j === cut ? 'held' : l < r && i === cut + 1 && j === r ? 'done' : undefined },
            ),
          ),
        },
      ],
    },
    note:
      l === r
        ? `Chỉ có ma trận ${nameOf(l)}: không phải nhân gì, tốn 0.`
        : `Nhân cuối cùng: ${spanOf(l, cut)} với ${spanOf(cut + 1, r)}. Tốn ${dp[l]![cut]} + ${dp[cut + 1]![r]} + ${sizes[l]} × ${sizes[cut + 1]} × ${sizes[r + 1]} = ${dp[l]![r]}.`,
    vars: { [`dp[${l}, ${r}]`]: dp[l]![r]!, 'Cách nhân': write(l, r), 'Đáp án': dp[0]![n - 1]! },
  };
}

export default {
  kind: 'direct',
  inputs: [sizesInput],
  presets: [
    { label: 'Dữ liệu mẫu', values: { sizes: '4, 10, 3, 12, 2, 7', focus: '0-4' } },
    { label: 'Ca đặc biệt: hai ma trận', values: { sizes: '3, 5, 2', focus: '0-1' } },
  ],
  hover: true,
  pick(values, key) {
    const focus = /^d(\d+-\d+)$/.exec(key)?.[1];
    return focus ? { ...values, focus } : undefined;
  },
  show,
} satisfies DirectViz as DirectViz;
