import { cellKey, readMap } from './core/map';
import type { Cell, DirectViz, Frame, GridRow, Mark, Values } from './core/types';

export const readCosts = (values: Values) => readMap(values, 'grid', '0123456789');
export const costInput = { id: 'grid', label: 'grid, mỗi ô một chữ số', hint: 'Mỗi hàng một cụm, tối đa 5 hàng 7 cột' };
export const costGrid = (id: string, label: string, rows: (number | undefined)[][], mark: (r: number, c: number) => Mark | undefined): GridRow => ({
  kind: 'grid',
  id,
  label,
  cells: rows.map((row, r) => row.map((x, c): Cell | null => (x === undefined ? null : { key: `${id}-${cellKey(r, c)}`, text: String(x), mark: mark(r, c) }))),
});

function show(values: Values): Frame {
  const grid = readCosts(values);
  const dp: number[][] = grid.map((row) => row.map(() => 0));
  const from: ([number, number] | undefined)[][] = grid.map((row) => row.map(() => undefined));
  grid.forEach((row, r) =>
    row.forEach((cost, c) => {
      const up = r > 0 ? dp[r - 1]![c]! : Infinity;
      const left = c > 0 ? dp[r]![c - 1]! : Infinity;
      if (r + c > 0) from[r]![c] = up <= left ? [r - 1, c] : [r, c - 1];
      dp[r]![c] = cost + (r + c > 0 ? Math.min(up, left) : 0);
    }),
  );
  const [row = 0, col = 0] = (values.focus ?? '').split('-').map(Number);
  const r = Math.min(row, grid.length - 1);
  const c = Math.min(col, grid[0]!.length - 1);
  const path = new Set<string>();
  for (let at = from[r]![c]; at; at = from[at[0]]![at[1]]) path.add(cellKey(...at));
  const best = from[r]![c];
  const sources = [[r - 1, c], [r, c - 1]].filter(([y, x]) => y! >= 0 && x! >= 0) as [number, number][];
  const is = (list: [number, number][], y: number, x: number) => list.some(([a, b]) => a === y && b === x);
  return {
    view: {
      rows: [
        costGrid('grid', 'grid: giá mỗi ô, và đường đi tốt nhất', grid, (y, x) => (y === r && x === c ? 'now' : path.has(cellKey(y, x)) ? 'done' : undefined)),
        costGrid('dp', 'dp: tổng nhỏ nhất tới từng ô', dp, (y, x) => (y === r && x === c ? 'now' : best && is([best], y, x) ? 'done' : is(sources, y, x) ? 'held' : undefined)),
      ],
    },
    note: !best
      ? `Ô xuất phát: chỉ tốn giá của chính nó, ${grid[r]![c]}.`
      : sources.length === 1
        ? `Ô ở ${r === 0 ? 'hàng đầu chỉ tới được từ bên trái' : 'cột đầu chỉ tới được từ bên trên'}: ${dp[best[0]]![best[1]]} + ${grid[r]![c]} = ${dp[r]![c]}.`
        : `Bên trên có ${dp[r - 1]![c]}, bên trái có ${dp[r]![c - 1]}. Lấy số nhỏ hơn rồi cộng giá ô này: ${Math.min(dp[r - 1]![c]!, dp[r]![c - 1]!)} + ${grid[r]![c]} = ${dp[r]![c]}.`,
    vars: { [`dp[${r}, ${c}]`]: dp[r]![c]!, 'Đáp án': dp.at(-1)!.at(-1)! },
  };
}

export default {
  kind: 'direct',
  inputs: [costInput],
  presets: [
    { label: 'Dữ liệu mẫu', values: { grid: '13124 25131 41512', focus: '1-3' } },
    { label: 'Ca đặc biệt: một hàng', values: { grid: '31425', focus: '0-3' } },
  ],
  hover: true,
  pick(values, key) {
    const [, r, c] = /cell(\d+)-(\d+)$/.exec(key) ?? [];
    return r === undefined ? undefined : { ...values, focus: `${r}-${c}` };
  },
  show,
} satisfies DirectViz as DirectViz;
