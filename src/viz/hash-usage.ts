import { readWord } from './core/input';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const chars = readWord(values, 'text', 8);
  const result: Frame[] = [];
  const count = new Map<string, number>();
  const marks: (Mark | undefined)[] = chars.map(() => undefined);

  const push = (note: string, line: string, i?: number, active?: { name: string; pulse: boolean }) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 's',
            label: 's',
            cells: chars.map((char, at) => ({
              key: `s${at}`,
              text: char,
              mark: at === i && !marks[at] ? 'now' : marks[at],
            })),
            pointers: i === undefined ? [] : [{ index: i, label: 'i' }],
          },
          {
            kind: 'hash',
            id: 'count',
            label: 'count (ký tự, số lần gặp)',
            entries: [...count].map(([name, times]) => ({
              key: `count-${name}`,
              name,
              value: String(times),
              mark: active?.name === name ? 'now' : undefined,
              pulse: active?.name === name && active.pulse,
              from: `s${chars.indexOf(name)}`,
            })),
          },
        ],
      },
      note,
      line,
      vars: i === undefined ? {} : { i, 's[i]': chars[i]!, 'count[s[i]]': count.get(chars[i]!) ?? 0 },
    });

  push('Chuẩn bị một bảng tra trống. Lượt thứ nhất chỉ để đếm.', 'init');
  chars.forEach((char, i) => {
    const seen = count.get(char) ?? 0;
    count.set(char, seen + 1);
    push(
      seen === 0
        ? `Gặp "${char}" lần đầu: thêm vào bảng với số lần là 1.`
        : `"${char}" đã có trong bảng: tăng lên ${seen + 1}. Tìm thấy ngay, không phải nhìn lại phần đã đi qua.`,
      'count',
      i,
      { name: char, pulse: seen > 0 },
    );
  });

  for (const [i, char] of chars.entries()) {
    const times = count.get(char)!;
    push(
      `${i === 0 ? 'Lượt thứ hai, đi lại từ đầu. ' : ''}Tra "${char}": bảng ghi ${times} lần${times > 1 ? ', bỏ qua' : ''}.`,
      'check',
      i,
      { name: char, pulse: false },
    );
    if (times === 1) {
      marks[i] = 'done';
      push(`"${char}" chỉ xuất hiện một lần. Đi từ trái sang nên đây là ký tự đầu tiên: trả về ${i}.`, 'found', i);
      return result;
    }
    marks[i] = 'out';
  }
  push(
    chars.length === 0
      ? 'Chuỗi rỗng nên không có gì để đếm: trả về -1.'
      : 'Ký tự nào cũng bị lặp: trả về -1.',
    'none',
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'hash-usage', region: 'first-unique' },
  inputs: [{ id: 'text', label: 'Chuỗi s', hint: 'Tối đa 8 chữ cái hoặc chữ số' }],
  presets: [
    { label: 'Dữ liệu mẫu: level', values: { text: 'level' } },
    { label: 'Ca đặc biệt: ký tự nào cũng lặp', values: { text: 'abab' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
