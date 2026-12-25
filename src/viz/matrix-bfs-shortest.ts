import { cellKey, DIRECTIONS, readMap, toggle } from './core/map';
import type { Frame, StepsViz, Values } from './core/types';
import { spread } from './matrix-bfs';

function frames(values: Values): Frame[] {
  const grid = readMap(values, 'grid');
  const [rows, cols] = [grid.length, grid[0]!.length];
  const result: Frame[] = [];
  const blocked = grid[0]![0] === 1;
  const distance = spread(grid.map((row) => row.map((x) => x === 0)), blocked ? [] : [[0, 0]]);
  const answer = distance[rows - 1]![cols - 1]!;
  const path = new Set<string>();

  const push = (note: string, line: string, steps: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'grid',
            id: 'grid',
            label: 'Từ góc trên trái tới góc dưới phải',
            cells: grid.map((row, r) =>
              row.map((wall, c) => {
                const d = distance[r]![c]!;
                const key = cellKey(r, c);
                const reached = d >= 0 && d <= steps;
                return {
                  key,
                  text: reached ? String(d) : '',
                  mark: wall ? 'out' : path.has(key) ? 'done' : !reached ? undefined : d === steps && !path.size ? 'now' : 'held',
                };
              }),
            ),
          },
        ],
      },
      note,
      line,
      vars: { ...(steps >= 0 && { steps }), ...vars },
    });

  if (blocked) {
    push('Ô xuất phát là tường nên không đi đâu được.', 'blocked', -1, { 'Trả về': -1 });
    return result;
  }
  push('Cho ô xuất phát vào hàng đợi và đánh dấu. Nó cách chính nó 0 bước.', 'start', 0);
  const last = Math.max(...distance.flat());
  for (let steps = 1; steps <= (answer < 0 ? last : answer); steps++) {
    const count = distance.flat().filter((d) => d === steps).length;
    push(`Vòng ${steps}: hàng đợi có ${count} ô, đều cách nơi xuất phát ${steps} bước.`, 'round', steps);
  }
  if (answer < 0) {
    push('Hàng đợi rỗng mà chưa tới đích: không có đường.', 'none', last, { 'Trả về': -1 });
    return result;
  }
  // Lần ngược từ đích, mỗi bước sang ô có số nhỏ hơn 1.
  let [r, c] = [rows - 1, cols - 1];
  path.add(cellKey(r, c));
  for (let d = answer - 1; d >= 0; d--) {
    const [dr, dc] = DIRECTIONS.find(([dr, dc]) => distance[r + dr]?.[c + dc] === d)!;
    [r, c] = [r + dr, c + dc];
    path.add(cellKey(r, c));
  }
  push(`Lấy ra đúng ô đích ở vòng ${answer}. Đi ngược theo số giảm dần thì thấy một đường ngắn nhất.`, 'found', answer, { 'Trả về': answer });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'matrix-bfs', region: 'shortest' },
  inputs: [{ id: 'grid', label: 'Lưới, 1 là tường', hint: 'Bấm vào ô để đổi, hoặc gõ từng hàng' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { grid: '00010 01000 01010 00010' } },
    { label: 'Ca đặc biệt: không có đường', values: { grid: '0010 0100 1000' } },
  ],
  pick: (values, key) => toggle(values, 'grid', key, (x) => 1 - x),
  frames,
} satisfies StepsViz as StepsViz;
