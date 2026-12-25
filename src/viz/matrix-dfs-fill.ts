import { InputError, readInt } from './core/input';
import { cellKey, DIRECTIONS, readMap, readSpot, toggle } from './core/map';
import type { Frame, StepsViz, Values } from './core/types';

const COLORS = 3;

function frames(values: Values): Frame[] {
  const image = readMap(values, 'grid', '012');
  const [r, c] = readSpot(values, 'start', image);
  const color = readInt(values, 'color');
  if (color < 0 || color >= COLORS) throw new InputError('color', 'Màu mới là 0, 1 hoặc 2.');
  const old = image[r]![c]!;
  const painted = new Set<string>();
  const stack: string[] = [];
  const result: Frame[] = [];

  const push = (note: string, line: string, now?: string) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'grid',
            id: 'image',
            label: 'image, mỗi số là một màu',
            cells: image.map((row, r) =>
              row.map((value, c) => {
                const key = cellKey(r, c);
                return { key, text: String(value), mark: key === now ? 'now' : stack.includes(key) ? 'held' : painted.has(key) ? 'done' : undefined };
              }),
            ),
          },
        ],
      },
      note,
      line,
      vars: { old, color, 'Độ sâu đệ quy': stack.length },
    });

  push(`Bắt đầu ở (${r}, ${c}). Màu cũ là ${old}, màu mới là ${color}.`, 'start', cellKey(r, c));
  if (old === color) {
    push('Màu mới trùng màu cũ: không có gì để tô, về luôn.', 'same');
    return result;
  }
  const paint = (r: number, c: number) => {
    if (image[r]?.[c] !== old) return;
    const key = cellKey(r, c);
    image[r]![c] = color;
    painted.add(key);
    stack.push(key);
    push(`Tô (${r}, ${c}) thành ${color}. Nó không còn màu ${old} nên sẽ không bị tô lại.`, 'paint', key);
    const before = result.length;
    for (const [dr, dc] of DIRECTIONS) paint(r + dr, c + dc);
    if (result.length === before) push(`Bốn phía của (${r}, ${c}) đều là biên, màu khác, hoặc đã tô. Lùi lại.`, 'spread', key);
    stack.pop();
  };
  paint(r, c);
  push(`Xong. Đã tô ${painted.size} ô.`, 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'matrix-dfs', region: 'flood-fill' },
  inputs: [
    { id: 'grid', label: 'image, chỉ gồm 0, 1, 2', hint: 'Bấm vào ô để đổi màu, hoặc gõ từng hàng' },
    { id: 'start', label: 'Ô bắt đầu', hint: 'Hàng, cột' },
    { id: 'color', label: 'Màu mới', hint: '0, 1 hoặc 2' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { grid: '1101 1100 0111', start: '1, 1', color: '2' } },
    { label: 'Ca đặc biệt: màu mới trùng màu cũ', values: { grid: '110 011', start: '0, 0', color: '1' } },
  ],
  pick: (values, key) => toggle(values, 'grid', key, (x) => (x + 1) % COLORS),
  frames,
} satisfies StepsViz as StepsViz;
