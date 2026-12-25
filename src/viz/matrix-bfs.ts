import { cellKey, DIRECTIONS, readMap, toggle } from './core/map';
import type { DirectViz, Frame, Values } from './core/types';

const WALL = 2;

/** Khoảng cách từ mỗi ô tới nguồn gần nhất. Ô không tới được thì là -1. */
export function spread(open: boolean[][], sources: [number, number][]): number[][] {
  const distance = open.map((row) => row.map(() => -1));
  for (const [r, c] of sources) distance[r]![c] = 0;
  const queue = [...sources];
  for (const [r, c] of queue) {
    for (const [dr, dc] of DIRECTIONS) {
      const [row, col] = [r + dr, c + dc];
      if (!open[row]?.[col] || distance[row]![col] !== -1) continue;
      distance[row]![col] = distance[r]![c]! + 1;
      queue.push([row, col]);
    }
  }
  return distance;
}

function show(values: Values): Frame {
  const grid = readMap(values, 'grid', '012');
  const sources = grid.flatMap((row, r) => row.flatMap((x, c): [number, number][] => (x === 1 ? [[r, c]] : [])));
  const distance = spread(grid.map((row) => row.map((x) => x !== WALL)), sources);
  const last = Math.max(0, ...distance.flat());
  const round = Math.min(Number(values.round), last);
  const front = distance.flat().filter((d) => d === round).length;
  const lost = grid.flat().filter((x, i) => x !== WALL && distance.flat()[i] === -1).length;
  return {
    view: {
      rows: [
        {
          kind: 'grid',
          id: 'map',
          label: 'Bấm một ô để đổi: trống, nguồn 0, tường',
          cells: grid.map((row, r) =>
            row.map((x, c) => {
              const d = distance[r]![c]!;
              const reached = d >= 0 && d <= round;
              return { key: cellKey(r, c), text: reached ? String(d) : '', mark: x === WALL ? 'out' : reached ? (d === round ? 'now' : 'held') : undefined };
            }),
          ),
        },
      ],
    },
    note: !sources.length
      ? 'Chưa có nguồn nào. Bấm vào một ô trống để đặt nguồn.'
      : round === 0
        ? `Vòng 0: ${sources.length} nguồn cùng vào hàng đợi một lúc, khoảng cách đều là 0.`
        : `Vòng ${round}: sóng tới thêm ${front} ô, mỗi ô cách nguồn gần nhất ${round} bước.${round === last && lost ? ` Còn ${lost} ô bị tường chặn.` : ''}`,
    vars: { 'Số nguồn': sources.length, 'Số vòng để phủ hết': last },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'grid', label: 'Lưới: 0 trống, 1 nguồn, 2 tường', hint: 'Mỗi hàng một cụm, tối đa 5 hàng 7 cột' }],
  presets: [
    { label: 'Hai nguồn', values: { grid: '1000000 0022000 0000200 0000201', round: '2' } },
    { label: 'Một nguồn', values: { grid: '0000000 0022000 0001200 0000200', round: '2' } },
    { label: 'Ca đặc biệt: có ô không tới được', values: { grid: '10002 00020 00200', round: '4' } },
  ],
  sliders: [{ id: 'round', label: 'Vòng', stops: Array.from({ length: 13 }, (_, i) => i) }],
  pick: (values, key) => toggle(values, 'grid', key, (x) => (x + 1) % 3),
  show,
} satisfies DirectViz as DirectViz;
