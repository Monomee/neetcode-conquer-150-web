import { InputError, readInt, readInts } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const set = [...new Set(readInts(values, 'nums', 8))].sort((a, b) => a - b);
  if (set.length === 0) throw new InputError('nums', 'Tập phải có ít nhất một số.');
  const x = readInt(values, 'x');
  const result: Frame[] = [];

  const push = (note: string, line: string, window?: [number, number], held: number[] = [], done?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'set',
            label: `SortedSet, luôn tăng dần. x = ${x}`,
            indexes: set.map(() => ''),
            cells: set.map((value, i) => ({
              key: `set${value}`,
              text: String(value),
              mark: value === done ? 'done' : held.includes(value) ? 'held' : window && (i < window[0] || i > window[1]) ? 'out' : undefined,
            })),
            window: window && { from: window[0], to: window[1] },
          },
        ],
      },
      note,
      line,
      vars,
    });

  const [min, max] = [set[0]!, set.at(-1)!];
  if (x <= min || x >= max) {
    const answer = x <= min ? min : max;
    push(
      x <= min ? `${x} không lớn hơn số nhỏ nhất, nên gần nhất chính là ${min}.` : `${x} không nhỏ hơn số lớn nhất, nên gần nhất chính là ${max}.`,
      x <= min ? 'low' : 'high',
      undefined,
      [],
      answer,
      { 'Trả về': answer },
    );
    return result;
  }
  const last = set.findLastIndex((value) => value <= x);
  const first = set.findIndex((value) => value >= x);
  const [below, above] = [set[last]!, set[first]!];
  push(`GetViewBetween(${min}, ${x}) nhìn vào các số không quá ${x}. Số lớn nhất trong đó là ${below}.`, 'below', [0, last], [below], undefined, { below });
  push(`GetViewBetween(${x}, ${max}) nhìn vào các số từ ${x} trở lên. Số nhỏ nhất trong đó là ${above}.`, 'above', [first, set.length - 1], [below, above], undefined, { below, above });
  const answer = x - below <= above - x ? below : above;
  push(
    below === above
      ? `${x} có sẵn trong tập nên cách nó 0. Trả về ${x}.`
      : `Cách ${below} là ${x - below}, cách ${above} là ${above - x}. Chọn ${answer}${x - below === above - x ? ', vì bằng nhau thì lấy số nhỏ' : ''}.`,
    'pick',
    undefined,
    [below, above],
    answer,
    { below, above, 'Trả về': answer },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'bst-sets-maps', region: 'closest' },
  inputs: [
    { id: 'nums', label: 'Các số trong tập', hint: 'Từ 1 đến 8 số, thứ tự nào cũng được' },
    { id: 'x', label: 'x', hint: 'Tìm số gần nó nhất' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '15, 3, 31, 8, 20', x: '13' } },
    { label: 'Ca đặc biệt: x quá lớn', values: { nums: '15, 3, 31, 8, 20', x: '40' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
