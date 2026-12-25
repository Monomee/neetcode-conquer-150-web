import { readInt, readInts } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  const k = readInt(values, 'k');
  const result: Frame[] = [];
  const prefix = [0];
  const seen = new Map([[0, 1]]);
  let count = 0;

  type Look = { i?: number; hits?: number[]; name?: number; fresh?: boolean };
  const push = (note: string, line: string, { i, hits = [], name, fresh }: Look = {}) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: 'nums',
            shift: 0.5,
            cells: nums.map((x, at) => ({
              key: `nums${at}`,
              text: String(x),
              mark: at === i ? 'now' : undefined,
            })),
          },
          {
            kind: 'array',
            id: 'prefix',
            label: 'sum tại từng vạch',
            cells: Array.from({ length: nums.length + 1 }, (_, at) =>
              at < prefix.length
                ? {
                    key: `prefix${at}`,
                    text: String(prefix[at]),
                    mark: hits.includes(at) ? 'done' : at === (i ?? -2) + 1 ? 'now' : undefined,
                  }
                : null,
            ),
          },
          {
            kind: 'hash',
            id: 'seen',
            label: 'seen (sum đã gặp, số lần)',
            entries: [...seen].map(([sum, times]) => ({
              key: `seen${sum}`,
              name: String(sum),
              value: String(times),
              mark: sum === name ? (fresh ? 'now' : 'done') : undefined,
              pulse: sum === name && times > 1,
              from: `prefix${prefix.indexOf(sum)}`,
            })),
          },
        ],
      },
      note,
      line,
      vars: { k, sum: prefix.at(-1)!, count },
    });

  push('Chưa cộng số nào thì sum = 0. Ghi sẵn vạch này vào bảng, để đoạn bắt đầu từ ô 0 cũng được đếm.', 'init');
  nums.forEach((x, i) => {
    const sum = prefix.at(-1)! + x;
    prefix.push(sum);
    push(`Cộng nums[${i}] = ${x}: sum = ${sum}.`, 'add', { i });

    const need = sum - k;
    const times = seen.get(need) ?? 0;
    count += times;
    const hits = prefix.slice(0, -1).flatMap((value, at) => (value === need ? [at] : []));
    push(
      times > 0
        ? `Cần một vạch cũ có sum bằng ${sum} - ${k < 0 ? `(${k})` : k} = ${need}. Bảng ghi ${times} vạch: thêm ${times} đoạn kết thúc tại ô ${i}.`
        : `Cần một vạch cũ có sum bằng ${sum} - ${k < 0 ? `(${k})` : k} = ${need}. Bảng không có, nên không đoạn nào kết thúc tại ô ${i} có tổng bằng ${k}.`,
      'lookup',
      { i, hits, name: need },
    );

    seen.set(sum, (seen.get(sum) ?? 0) + 1);
    push(`Ghi vạch hiện tại vào bảng: sum = ${sum} đã gặp ${seen.get(sum)} lần.`, 'store', {
      i,
      name: sum,
      fresh: true,
    });
  });
  push(`Hết mảng: có ${count} đoạn con có tổng bằng ${k}.`, 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'prefix-sums', region: 'count-subarrays' },
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Tối đa 8 số, cách nhau bằng dấu phẩy' },
    { id: 'k', label: 'Tổng cần tìm k', hint: 'Một số nguyên' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '3, 1, 2, 4, -1', k: '3' } },
    { label: 'Ca đặc biệt: toàn số 0', values: { nums: '0, 0, 0', k: '0' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
