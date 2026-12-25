import type { Frame, StepsViz, Values } from './core/types';
import { costGrid, costInput, readCosts } from './dp-2d';

function frames(values: Values): Frame[] {
  const grid = readCosts(values);
  const dp: (number | undefined)[][] = grid.map((row) => row.map(() => undefined));
  const result: Frame[] = [];
  const push = (note: string, line: string, r: number, c: number, vars: Frame['vars'] = {}) => {
    const source = (y: number, x: number) => line !== 'done' && ((y === r - 1 && x === c) || (y === r && x === c - 1));
    const end = line === 'done' ? 'done' : 'now';
    result.push({
      view: {
        rows: [
          costGrid('grid', 'grid', grid, (y, x) => (y === r && x === c ? end : undefined)),
          costGrid('dp', 'dp', dp, (y, x) => (y === r && x === c ? end : source(y, x) ? 'held' : undefined)),
        ],
      },
      note,
      line,
      vars: { r, c, ...vars },
    });
  };
  grid.forEach((row, r) =>
    row.forEach((cost, c) => {
      const up = dp[r - 1]?.[c];
      const left = dp[r]![c - 1];
      const before = r + c === 0 ? 0 : Math.min(up ?? Infinity, left ?? Infinity);
      dp[r]![c] = cost + before;
      const [line, why] =
        up !== undefined && left !== undefined
          ? ['both', `Trên có ${up}, trái có ${left}: lấy ${before}`]
          : up !== undefined
            ? ['side', `Cột đầu, chỉ có thể từ trên xuống: ${up}`]
            : left !== undefined
              ? ['top', `Hàng đầu, chỉ có thể từ trái sang: ${left}`]
              : ['first', 'Ô xuất phát, chưa có gì phía trước: 0'];
      push(`${why}. Cộng giá ${cost} được ${cost + before}.`, line!, r, c, { before });
    }),
  );
  const answer = dp.at(-1)!.at(-1)!;
  push(`Ô cuối cùng là đáp án: ${answer}.`, 'done', grid.length - 1, grid[0]!.length - 1, { 'Trả về': answer });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'dp-2d', region: 'table' },
  inputs: [costInput],
  presets: [
    { label: 'Dữ liệu mẫu', values: { grid: '1312 2513 4151' } },
    { label: 'Ca đặc biệt: một cột', values: { grid: '3 1 4 2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
