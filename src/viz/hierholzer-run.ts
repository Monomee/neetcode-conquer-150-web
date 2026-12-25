import type { Frame, StepsViz, Values } from './core/types';
import { other, shapeOf, shapeRow } from './hierholzer';

function frames(values: Values): Frame[] {
  const shape = shapeOf(values);
  const total = shape.edges.length + 1;
  const used = new Set<number>();
  const stack: number[] = [];
  const path: number[] = [];
  const result: Frame[] = [];
  const push = (note: string, line: string, last?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          shapeRow(shape, 'Cạnh đã vẽ thì mờ đi', used, (v) => ({ mark: v === stack.at(-1) ? 'now' : undefined }), last),
          { kind: 'array', id: 'stack', label: 'Các lời gọi đang mở', indexes: Array.from({ length: total }, () => ''), cells: Array.from({ length: total }, (_, i) => (stack[i] === undefined ? null : { key: `s${i}`, text: String(stack[i]), mark: i === stack.length - 1 ? 'now' : 'held' })) },
          { kind: 'array', id: 'path', label: 'Kết quả, ghi từ cuối về đầu', indexes: Array.from({ length: total }, () => ''), cells: Array.from({ length: total }, (_, i) => { const v = path[total - 1 - i]; return v === undefined ? null : { key: `p${total - 1 - i}`, text: String(v), mark: 'done' }; }) },
        ],
      },
      note,
      line,
      vars,
    });
  const walk = (v: number, last?: number) => {
    stack.push(v);
    push(last === undefined ? `Đặt bút ở đỉnh ${v}.` : `Vẽ cạnh tới ${v}, cạnh này biến mất.`, 'enter', last);
    shape.edges.forEach((edge, e) => {
      const to = other(edge, v);
      if (to === undefined || used.has(e)) return;
      used.add(e);
      walk(to, e);
    });
    path.push(v);
    push(`Đỉnh ${v} hết cạnh để đi: kẹt. Ghi ${v} vào chỗ trống cuối cùng rồi lùi lại.`, 'write');
    stack.pop();
  };
  walk(0);
  const answer = [...path].reverse().join(' ');
  push(`Đọc từ trái sang phải là một nét vẽ đủ ${shape.edges.length} cạnh.`, 'done', undefined, { 'Trả về': answer });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'hierholzer', region: 'draw' },
  inputs: [],
  presets: [
    { label: 'Phong bì', values: { shape: 'envelope' } },
    { label: 'Hai tam giác: về lại chỗ cũ', values: { shape: 'bow' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
