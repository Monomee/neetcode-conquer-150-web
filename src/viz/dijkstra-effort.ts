import { cellKey, DIRECTIONS, readMap } from './core/map';
import type { Cell, Frame, GridRow, StepsViz, Values } from './core/types';

type Entry = { r: number; c: number; effort: number };

function frames(values: Values): Frame[] {
  const heights = readMap(values, 'heights', '0123456789');
  const [rows, cols] = [heights.length, heights[0]!.length];
  const best = heights.map((row) => row.map(() => Infinity));
  const settled = new Set<string>();
  let heap: Entry[] = [{ r: 0, c: 0, effort: 0 }];
  best[0]![0] = 0;
  const result: Frame[] = [];

  const push = (note: string, line: string, now?: Entry, fresh: string[] = [], vars: Frame['vars'] = {}) => {
    const grid = (id: string, label: string, text: (r: number, c: number) => string): GridRow => ({
      kind: 'grid',
      id,
      label,
      cells: heights.map((row, r) =>
        row.map((_, c): Cell => {
          const key = cellKey(r, c);
          return { key: `${id}-${key}`, text: text(r, c), mark: now && key === cellKey(now.r, now.c) ? 'now' : fresh.includes(key) ? 'held' : settled.has(key) ? 'done' : undefined };
        }),
      ),
    });
    result.push({
      view: { rows: [grid('heights', 'heights: độ cao', (r, c) => String(heights[r]![c])), grid('best', 'best: ít sức nhất tới giờ', (r, c) => (best[r]![c] === Infinity ? '∞' : String(best[r]![c])))] },
      note,
      line,
      vars: { 'Trong heap': heap.map(({ r, c, effort }) => `(${r},${c}):${effort}`).join(' ') || 'rỗng', ...vars },
    });
  };

  push('Ô xuất phát chưa phải bước nào nên tốn 0. Cho vào heap.', 'start');
  while (heap.length) {
    const now = heap.shift()!;
    const { r, c, effort } = now;
    if (r === rows - 1 && c === cols - 1) {
      settled.add(cellKey(r, c));
      push(`Lấy ra đúng ô đích, tốn ${effort}. Mọi thứ còn trong heap đều không rẻ hơn, nên dừng được ngay.`, 'found', now, [], { 'Trả về': effort });
      return result;
    }
    if (effort > best[r]![c]!) {
      push(`Lấy ra (${r}, ${c}) với ${effort}, mà best chỉ còn ${best[r]![c]}: bản cũ, bỏ qua.`, 'stale', now);
      continue;
    }
    settled.add(cellKey(r, c));
    const fresh: string[] = [];
    for (const [dr, dc] of DIRECTIONS) {
      const [row, col] = [r + dr, c + dc];
      const height = heights[row]?.[col];
      if (height === undefined) continue;
      const next = Math.max(effort, Math.abs(height - heights[r]![c]!));
      if (next >= best[row]![col]!) continue;
      best[row]![col] = next;
      heap.push({ r: row, c: col, effort: next });
      fresh.push(cellKey(row, col));
    }
    heap = heap.sort((a, b) => a.effort - b.effort);
    push(`Lấy ra (${r}, ${c}), tốn ${effort}. ${fresh.length ? `Có ${fresh.length} ô bên cạnh tới được với ít sức hơn trước: ghi lại và cho vào heap.` : 'Không ô bên cạnh nào được lợi thêm.'}`, 'relax', now, fresh);
  }
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'dijkstra', region: 'effort' },
  inputs: [{ id: 'heights', label: 'heights, mỗi ô một chữ số', hint: 'Mỗi hàng một cụm, tối đa 5 hàng 7 cột' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { heights: '122 382 535' } },
    { label: 'Ca đặc biệt: vòng xa mà nhẹ hơn', values: { heights: '1811 1818 1118' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
