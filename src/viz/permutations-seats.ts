import { InputError, readWords } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const people = readWords(values, 'people', 4, 1);
  if (people.length === 0 || new Set(people).size < people.length) throw new InputError('people', 'Nhập từ 1 đến 4 chữ cái khác nhau.');
  const apart = readWords(values, 'apart', 2, 1);
  if (apart.length !== 2 || apart.some((name) => !people.includes(name))) throw new InputError('apart', 'Nhập đúng hai người có trong danh sách.');
  const used = people.map(() => false);
  const row: number[] = [];
  const found: string[] = [];
  const result: Frame[] = [];

  const push = (note: string, line: string, clash = -1, full = false) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'people',
            label: 'people, người đã có ghế thì mờ đi',
            cells: people.map((text, i) => ({ key: `person${i}`, text, mark: i === clash ? 'wrong' : used[i] ? 'out' : undefined })),
          },
          {
            kind: 'array',
            id: 'row',
            label: 'Hàng ghế',
            cells: people.map((_, seat) => {
              const i = row[seat];
              return i === undefined
                ? null
                : { key: `seat${i}`, text: people[i]!, mark: full ? 'done' : seat === row.length - 1 ? 'now' : 'held', from: `person${i}` };
            }),
          },
        ],
      },
      note,
      line,
      vars: { 'Kết quả': found.join(' ') || 'chưa có' },
    });

  const fill = () => {
    if (row.length === people.length) {
      found.push(row.map((i) => people[i]).join(''));
      push(`Đủ ghế: ghi ${found.at(-1)}.`, 'full', -1, true);
      return;
    }
    people.forEach((name, i) => {
      if (used[i]) return;
      const beside = people[row.at(-1)!];
      if (beside && apart.includes(beside) && apart.includes(name)) {
        push(`${name} không được ngồi cạnh ${beside}. Bỏ qua ngay, khỏi thử tiếp nhánh này.`, 'clash', i);
        return;
      }
      used[i] = true;
      row.push(i);
      push(`Ghế ${row.length}: xếp ${name}, đánh dấu ${name} đã có ghế.`, 'choose');
      fill();
      row.pop();
      used[i] = false;
      push(`Cho ${name} đứng dậy: gỡ khỏi ghế và bỏ đánh dấu.`, 'undo');
    });
  };
  fill();
  push(found.length ? `Xong: ${found.length} cách xếp.` : 'Không có cách nào thỏa điều kiện.', 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'permutations', region: 'seats' },
  inputs: [
    { id: 'people', label: 'Mọi người', hint: 'Từ 2 đến 4 chữ cái' },
    { id: 'apart', label: 'Hai người không ngồi cạnh nhau', hint: 'Ví dụ: A B' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { people: 'A B C', apart: 'A B' } },
    { label: 'Ca đặc biệt: chỉ hai người', values: { people: 'A B', apart: 'A B' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
