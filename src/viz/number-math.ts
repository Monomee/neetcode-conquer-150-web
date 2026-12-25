import { readInt } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n', 9_999_999);
  const text = String(Math.abs(n));
  const size = text.length;
  const result: Frame[] = [];
  let count = 0;

  const push = (note: string, line: string) => {
    const left = size - count;
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'rest',
            label: 'rest',
            indexes: Array(size).fill(''),
            cells: [...text].map((digit, i) => (i < left ? { key: `digit${i}`, text: digit, mark: i === left - 1 ? 'now' : undefined } : null)),
          },
          {
            kind: 'array',
            id: 'taken',
            label: 'Các chữ số đã tách, hàng đơn vị ra trước',
            indexes: Array(size).fill(''),
            cells: Array.from({ length: size }, (_, i) => (i < count ? { key: `digit${size - 1 - i}`, text: text[size - 1 - i]!, mark: 'done' } : null)),
          },
        ],
      },
      note,
      line,
      vars: { rest: left ? text.slice(0, left) : 0, count },
    });
  };

  push(n < 0 ? `Bỏ dấu âm trước: rest = ${text}. Chữ số cuối là rest % 10.` : `Bắt đầu với rest = ${text}. Chữ số cuối là rest % 10.`, 'start');
  while (count < size) {
    const digit = text[size - 1 - count];
    const rest = Number(text.slice(0, size - count));
    count++;
    push(`${rest} % 10 = ${digit} là chữ số cuối. ${rest} / 10 = ${Math.floor(rest / 10)}, bỏ chữ số đó đi.`, 'digit');
  }
  push(`rest = 0 nên dừng. Có ${count} chữ số.`, 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'number-math', region: 'count-digits' },
  inputs: [{ id: 'n', label: 'n', hint: 'Tối đa 7 chữ số' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { n: '40725' } },
    { label: 'Số âm', values: { n: '-318' } },
    { label: 'Ca đặc biệt: số 0', values: { n: '0' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
