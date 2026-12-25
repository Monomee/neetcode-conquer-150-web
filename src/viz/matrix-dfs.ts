import { InputError } from './core/input';
import { cellKey, DIRECTIONS, readMap, readSpot, toggle } from './core/map';
import type { DirectViz, Frame, Values } from './core/types';

type Visit = { r: number; c: number; depth: number; above: Visit | null };

function show(values: Values): Frame {
  const grid = readMap(values, 'grid');
  const [r, c] = readSpot(values, 'start', grid);
  if (grid[r]![c] === 1) throw new InputError('start', `Ô (${r}, ${c}) đang là tường, chọn ô khác.`);
  const dfs = values.method === 'dfs';
  const seen = new Set<string>();
  const visits: Visit[] = [];
  const enter = (r: number, c: number, above: Visit | null): Visit | null => {
    if (grid[r]?.[c] !== 0 || seen.has(cellKey(r, c))) return null;
    const visit = { r, c, depth: above ? above.depth + 1 : 1, above };
    seen.add(cellKey(r, c));
    visits.push(visit);
    return visit;
  };
  const dive = (r: number, c: number, above: Visit | null) => {
    const visit = enter(r, c, above);
    if (visit) for (const [dr, dc] of DIRECTIONS) dive(r + dr, c + dc, visit);
  };
  if (dfs) dive(r, c, null);
  else {
    enter(r, c, null);
    // visits dài ra trong lúc lặp, nên nó cũng chính là hàng đợi.
    for (const visit of visits) for (const [dr, dc] of DIRECTIONS) enter(visit.r + dr, visit.c + dc, visit);
  }

  const step = Math.min(Number(values.step), visits.length);
  const now = visits[step - 1]!;
  const order = new Map(visits.slice(0, step).map((visit, i) => [cellKey(visit.r, visit.c), i + 1]));
  const trail = new Set<string>();
  for (let at = now.above; at; at = at.above) trail.add(cellKey(at.r, at.c));
  const steps = `${now.depth - 1} bước`;
  return {
    view: {
      rows: [
        {
          kind: 'grid',
          id: 'map',
          label: 'Số trong ô là thứ tự ghé, ô gạch là tường',
          cells: grid.map((row, r) =>
            row.map((wall, c) => {
              const key = cellKey(r, c);
              const at = order.get(key);
              return {
                key,
                text: at ? String(at) : '',
                mark: wall ? 'out' : at === step ? 'now' : trail.has(key) ? 'held' : at ? 'done' : undefined,
              };
            }),
          ),
        },
      ],
    },
    note: dfs
      ? `Ô thứ ${step}. Các ô xanh dương là đường đi từ ô bắt đầu, vẫn đang nằm trong call stack.`
      : `Ô thứ ${step}. BFS ghé ô gần trước, nên đường xanh dương luôn là đường ngắn nhất.`,
    vars: dfs
      ? { 'Độ sâu đệ quy': now.depth, 'Sâu nhất': Math.max(...visits.map(({ depth }) => depth)), 'Tổng số ô': visits.length }
      : { 'Cách ô bắt đầu': steps, 'Tổng số ô': visits.length },
  };
}

export default {
  kind: 'direct',
  inputs: [
    { id: 'grid', label: 'Lưới, 1 là tường', hint: 'Mỗi hàng một cụm, tối đa 5 hàng 7 cột' },
    { id: 'start', label: 'Ô bắt đầu', hint: 'Hàng, cột' },
  ],
  presets: [
    { label: 'DFS', values: { grid: '0000000 0111010 0001010 0101000 0000010', start: '0, 0', step: '12', method: 'dfs' } },
    { label: 'So với BFS', values: { method: 'bfs' } },
    { label: 'Ca đặc biệt: lưới trống', values: { grid: '000000 000000 000000 000000', start: '0, 0', step: '24', method: 'dfs' } },
  ],
  sliders: [{ id: 'step', label: 'Đã ghé mấy ô', stops: Array.from({ length: 35 }, (_, i) => i + 1) }],
  pick(values, key) {
    const [r, c] = readSpot(values, 'start', readMap(values, 'grid'));
    return key === cellKey(r, c) ? undefined : toggle(values, 'grid', key, (x) => 1 - x);
  },
  show,
} satisfies DirectViz as DirectViz;
