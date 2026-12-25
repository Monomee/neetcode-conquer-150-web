import { InputError, readInt } from './core/input';
import type { ArrayRow, DirectViz, Frame, Values } from './core/types';

const BITS = 8;
const FULL = 2 ** BITS;

function read(values: Values, field: string) {
  const value = readInt(values, field, FULL - 1);
  if (value < 0) throw new InputError(field, `${field} từ 0 đến ${FULL - 1}, vừa đủ ${BITS} bit.`);
  return value;
}

const row = (id: string, label: string, value: number, mark: 'held' | 'done' = 'held'): ArrayRow => ({
  kind: 'array',
  id,
  label,
  indexes: Array.from({ length: BITS }, (_, i) => String(BITS - 1 - i)),
  cells: Array.from({ length: BITS }, (_, i) => {
    const bit = BITS - 1 - i;
    const on = (value >> bit) & 1;
    return { key: `${id}${bit}`, text: String(on), mark: on ? mark : undefined };
  }),
});

type Op = { label: string; name: string; second?: 'b' | 'a - 1'; compute(a: number, b: number): number; note: string };
const OPS: Record<string, Op> = {
  and: {
    label: 'a & b',
    name: 'AND',
    second: 'b',
    compute: (a, b) => a & b,
    note: 'AND: ra 1 khi cả hai bit đều là 1. Dùng để giữ lại những bit mình quan tâm.',
  },
  or: {
    label: 'a | b',
    name: 'OR',
    second: 'b',
    compute: (a, b) => a | b,
    note: 'OR: ra 1 khi có ít nhất một bit là 1. Dùng để bật bit.',
  },
  xor: {
    label: 'a ^ b',
    name: 'XOR',
    second: 'b',
    compute: (a, b) => a ^ b,
    note: 'XOR: ra 1 khi hai bit khác nhau. Thử đặt b giống hệt a, kết quả sẽ là 0.',
  },
  not: {
    label: '~a',
    name: 'NOT',
    compute: (a) => ~a & (FULL - 1),
    note: 'NOT: lật mọi bit, 0 thành 1 và 1 thành 0.',
  },
  left: {
    label: 'a << 1',
    name: 'dịch trái',
    compute: (a) => (a << 1) & (FULL - 1),
    note: 'Dịch trái một bậc: giá trị gấp đôi, bên phải thêm số 0. Bit rơi ra khỏi 8 ô thì mất.',
  },
  right: {
    label: 'a >> 1',
    name: 'dịch phải',
    compute: (a) => a >> 1,
    note: 'Dịch phải một bậc: chia đôi và bỏ phần lẻ. Bit cuối cùng rơi mất.',
  },
  drop: {
    label: 'a & (a - 1)',
    name: 'xóa bit thấp nhất',
    second: 'a - 1',
    compute: (a) => a & (a - 1),
    note: 'Trừ 1 làm bit 1 thấp nhất thành 0, còn các bit bên phải nó thành 1. AND lại thì đúng bit đó biến mất.',
  },
};

function show(values: Values): Frame {
  const a = read(values, 'a');
  const b = read(values, 'b');
  const { label, second, compute, note, name } = OPS[values.op!]!;
  const result = compute(a, b);
  const other = second === 'b' ? b : a === 0 ? FULL - 1 : a - 1;
  return {
    view: {
      rows: [
        row('a', `a = ${a}`, a),
        ...(second ? [row(second === 'b' ? 'b' : 'less', `${second} = ${second === 'b' ? b : a - 1}`, other)] : []),
        row('result', `${label} = ${result}`, result, 'done'),
      ],
    },
    note,
    vars: {
      'Phép toán': name,
      'Kết quả': result,
      // sbyte: bit cao nhất mang giá trị âm
      'Đọc theo kiểu có dấu': result >= FULL / 2 ? result - FULL : result,
    },
  };
}

export default {
  kind: 'direct',
  inputs: [
    { id: 'a', label: 'a', hint: 'Từ 0 đến 255' },
    { id: 'b', label: 'b', hint: 'Từ 0 đến 255' },
  ],
  // Chỉ nút đầu đặt a và b, các nút sau giữ nguyên bit người học đã bấm.
  presets: Object.entries(OPS).map(([op, { label }], i) => ({
    label,
    values: { op, ...(i === 0 && { a: '44', b: '26' }) },
  })),
  pick(values, key) {
    const [, field, bit] = /^([ab])(\d)$/.exec(key) ?? [];
    return field === undefined ? undefined : { ...values, [field]: String(Number(values[field]) ^ (1 << Number(bit))) };
  },
  show,
} satisfies DirectViz as DirectViz;
