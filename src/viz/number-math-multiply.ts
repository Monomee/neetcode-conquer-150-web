import { InputError, readInt } from './core/input';
import type { ArrayRow, Frame, StepsViz, Values } from './core/types';

const MOST_B = 63;

function frames(values: Values): Frame[] {
  const a = readInt(values, 'a', 20);
  const b = readInt(values, 'b', MOST_B);
  if (b < 0) throw new InputError('b', 'b không được âm.');
  const bits = b.toString(2).length;
  const result: Frame[] = [];
  let sum = 0;
  let adds = 0;

  // Cột i ứng với 2 mũ i: hàng trên là bit của b, hàng dưới là a nhân 2 mũ i.
  const push = (note: string, line: string, at: number, shown: number, vars: Frame['vars'] = {}) => {
    const row = (id: string, label: string, text: (i: number) => string | undefined): ArrayRow => ({
      kind: 'array',
      id,
      label,
      indexes: Array.from({ length: bits }, (_, i) => `×${2 ** i}`),
      cells: Array.from({ length: bits }, (_, i) => {
        const value = text(i);
        const used = (b >> i) & 1;
        const mark = i === at ? 'now' : i < at || at < 0 ? (used ? 'done' : 'out') : undefined;
        return value === undefined ? null : { key: `${id}${i}`, text: value, mark: line === 'start' ? undefined : mark };
      }),
    });
    result.push({
      view: {
        rows: [
          row('bits', `b = ${b}, viết nhị phân, hàng nhỏ bên trái`, (i) => String((b >> i) & 1)),
          row('powers', 'power: a gấp đôi mỗi cột', (i) => (i < shown ? String(a * 2 ** i + 0) : undefined)),
        ],
      },
      note,
      line,
      vars: { result: sum, 'Số phép cộng': adds, 'Cộng từng cái một': b, ...vars },
    });
  };

  push(`${b} là tổng của các lũy thừa của 2. Vậy ${a} × ${b} là tổng của vài lần gấp đôi của ${a}.`, 'start', -1, 1);
  for (let i = 0; b >> i > 0; i++) {
    const power = a * 2 ** i;
    if ((b >> i) & 1) {
      sum += power;
      adds++;
      push(`Bit này là 1: cộng ${power} vào kết quả, được ${sum}.`, 'add', i, i + 1);
    } else {
      push(`Bit này là 0: bỏ qua ${power}, chỉ gấp đôi rồi đi tiếp.`, 'double', i, i + 1);
    }
    adds++; // power += power
  }
  push(`Xong: ${a} × ${b} = ${sum + 0}, chỉ sau ${adds} phép cộng.`, 'done', -1, bits, { 'Trả về': sum + 0 });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'number-math', region: 'multiply' },
  inputs: [
    { id: 'a', label: 'a', hint: 'Từ -20 đến 20' },
    { id: 'b', label: 'b', hint: `Từ 0 đến ${MOST_B}` },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { a: '7', b: '13' } },
    { label: 'b lớn', values: { a: '3', b: '50' } },
    { label: 'Ca đặc biệt: b = 0', values: { a: '9', b: '0' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
