import { readWord } from './core/input';
import type { Frame, Mark, StackRow, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const chars = readWord(values, 'text', 8);
  const result: Frame[] = [];
  const stack: number[] = []; // vị trí trong s của các ký tự đang giữ
  const removed = new Set<number>();

  type Look = { i?: number; top?: boolean; finished?: boolean };
  const push = (note: string, line: string, { i, top, finished }: Look = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 's',
            label: 's',
            cells: chars.map((char, at) => {
              const mark: Mark | undefined = at === i ? 'now' : removed.has(at) ? 'out' : undefined;
              return { key: `s${at}`, text: char, mark };
            }),
            pointers: i === undefined ? [] : [{ index: i, label: 'c' }],
          },
          {
            kind: 'stack',
            id: 'stack',
            label: 'stack',
            room: 1,
            items: stack.map((at, level) => ({
              key: `kept${at}`,
              text: chars[at]!,
              from: `s${at}`,
              mark: finished ? 'done' : top && level === stack.length - 1 ? 'now' : 'held',
            })),
          },
        ],
      },
      note,
      line,
      vars: { 'Đang giữ': stack.length },
    });

  push('Stack giữ những ký tự chưa bị xóa. Ký tự gần nhất luôn ở đỉnh.', 'init');
  chars.forEach((char, i) => {
    const before = stack.at(-1);
    if (before !== undefined && chars[before] === char) {
      push(`Đỉnh là "${char}", giống ký tự vừa tới. Hai ký tự này đang đứng cạnh nhau.`, 'compare', { i, top: true });
      stack.pop();
      removed.add(before).add(i);
      const next = stack.at(-1);
      push(
        `Pop: cả hai biến mất. ${
          next === undefined ? 'Stack rỗng.' : `"${chars[next]}" lộ ra, sẵn sàng ghép với ký tự kế tiếp.`
        }`,
        'pop',
      );
      return;
    }
    stack.push(i);
    push(
      before === undefined
        ? `Stack rỗng, không có gì để so: đẩy "${char}" vào.`
        : `Đỉnh là "${chars[before]}", khác "${char}": đẩy "${char}" vào.`,
      'push',
      { i, top: true },
    );
  });
  const left = stack.map((at) => chars[at]).join('');
  push(
    left ? `Hết chuỗi. Đọc từ đáy lên đỉnh được kết quả: "${left}".` : 'Hết chuỗi. Stack rỗng nên kết quả là chuỗi rỗng.',
    'done',
    { finished: true },
  );

  const rows = result.map(({ view }) => view.rows[1] as StackRow);
  const room = Math.max(1, ...rows.map(({ items }) => items.length));
  for (const row of rows) row.room = room;
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'stacks', region: 'remove-pairs' },
  inputs: [{ id: 'text', label: 'Chuỗi s', hint: 'Tối đa 8 chữ cái hoặc chữ số' }],
  presets: [
    { label: 'Dữ liệu mẫu: cabbad', values: { text: 'cabbad' } },
    { label: 'Ca đặc biệt: xóa sạch', values: { text: 'aabccb' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
