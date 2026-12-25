import { readSorted } from './core/input';
import type { Cell, Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readSorted(values, 'nums', 8);
  const result: Frame[] = [];
  const cells: Cell[] = nums.map((x, i) => ({ key: `nums${i}`, text: String(x) }));
  let write = 1;

  type Look = { read?: number; finished?: boolean };
  const push = (note: string, line: string, { read, finished }: Look = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: 'nums',
            cells: cells.map((cell, i) => ({
              ...cell,
              mark:
                i === read ? 'now' : i < write ? (finished ? 'done' : 'held') : finished ? 'out' : undefined,
            })),
            pointers: [
              ...(write < nums.length ? [{ index: write, label: 'write' }] : []),
              ...(read === undefined ? [] : [{ index: read, label: 'read' }]),
            ],
          },
        ],
      },
      note,
      line,
      vars: { write: nums.length ? write : 0, ...(read === undefined ? {} : { read }) },
    });

  if (nums.length === 0) {
    push('Mảng rỗng: không có số nào để giữ, trả về 0.', 'empty');
    return result;
  }
  push('Số đầu tiên chắc chắn được giữ. write là ô sẽ ghi số giữ lại kế tiếp.', 'init');
  for (let read = 1; read < nums.length; read++) {
    const x = nums[read]!;
    const last = cells[write - 1]!.text;
    if (String(x) === last) {
      push(`read thấy ${x}, trùng với số vừa giữ: bỏ qua, write đứng yên.`, 'compare', { read });
      continue;
    }
    push(`read thấy ${x}, khác số vừa giữ là ${last}: đây là số mới.`, 'compare', { read });
    const at = write++;
    // Chép sang: ô ở `read` vẫn còn đó, nên bản sao mang khóa riêng và bay ra từ `read`.
    if (at !== read) cells[at] = { key: `copy${read}`, text: String(x), from: `nums${read}` };
    push(
      at === read
        ? `Ô ${at} đang chứa đúng số ${x}, ghi đè lên chính nó. Cả hai cùng tiến.`
        : `Ghi ${x} vào ô ${at}. Số bị đè lên là số trùng đã bỏ, hoặc đã được chép đi rồi.`,
      'keep',
    );
  }
  push(
    `Trả về ${write}: ${write} ô đầu là kết quả, phần sau là đồ thừa, không cần dọn.`,
    'done',
    { finished: true },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'two-pointers', region: 'unique' },
  inputs: [{ id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số, xếp tăng dần' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '1, 1, 2, 3, 3, 3, 5' } },
    { label: 'Ca đặc biệt: mọi số bằng nhau', values: { nums: '4, 4, 4, 4' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
