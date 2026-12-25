import { InputError, readInt, readInts } from './core/input';
import type { Frame, Mark, StepsViz, Values } from './core/types';

const signed = (x: number) => (x < 0 ? `(${x})` : String(x));

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 8);
  if (nums.length === 0) throw new InputError('nums', 'Nhập ít nhất một số.');
  const k = readInt(values, 'k');
  if (k < 1 || k > nums.length) throw new InputError('k', `k phải từ 1 đến ${nums.length}, là số phần tử của mảng.`);

  const result: Frame[] = [];
  let l = 0;
  let sum = 0;
  let best = -Infinity;
  let bestAt = 0;
  let steps = 0;

  type Look = { to: number; now?: number; window?: Mark; done?: boolean };
  const push = (note: string, line: string, { to, now, window, done }: Look) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 'nums',
            label: `nums, k = ${k}`,
            cells: nums.map((x, i) => {
              const inside = i >= l && i <= to;
              const mark: Mark | undefined =
                i === now ? 'now' : inside ? (done ? 'done' : 'held') : i < l || done ? 'out' : undefined;
              return { key: `nums${i}`, text: String(x), mark };
            }),
            window: { from: l, to, mark: window },
          },
        ],
      },
      note,
      line,
      vars: { sum, best: best === -Infinity ? 'chưa có' : best, 'Số phép cộng trừ': steps },
    });

  push(`Cần đoạn dài đúng ${k} có tổng lớn nhất. Cửa sổ đang rỗng, sum = 0.`, 'init', { to: -1 });
  nums.forEach((x, r) => {
    sum += x;
    steps++;
    const size = r - l + 1;
    push(
      size < k
        ? `Thêm ${x} vào bên phải: sum = ${sum}. Mới có ${size} trên ${k} số, chưa ghi nhận được.`
        : `Thêm ${x} vào bên phải: sum = ${sum - x} + ${signed(x)} = ${sum}. Cửa sổ vừa đủ ${k} số.`,
      'add',
      { to: r, now: r },
    );
    if (size < k) return;

    const record = sum > best;
    push(
      best === -Infinity
        ? `Đoạn đầu tiên đủ ${k} số: ghi best = ${sum}.`
        : record
          ? `${sum} lớn hơn best cũ là ${best}: ghi best = ${sum}.`
          : `${sum} không lớn hơn best là ${best}: giữ nguyên.`,
      'record',
      { to: r, window: record ? 'done' : undefined },
    );
    if (record) {
      best = sum;
      bestAt = l;
      result.at(-1)!.vars!['best'] = best;
    }

    const gone = nums[l]!;
    sum -= gone;
    steps++;
    l++;
    push(
      r === nums.length - 1
        ? `Bỏ ${gone} ở bên trái như mọi lượt. Đã hết mảng nên không còn số nào để thêm.`
        : `Bỏ ${gone} ở bên trái: sum = ${sum}. Các số ở giữa không ai phải cộng lại.`,
      'remove',
      { to: r },
    );
  });

  l = bestAt;
  const average = (best / k).toLocaleString('vi', { maximumFractionDigits: 2 });
  push(`Đoạn tốt nhất có tổng ${best}, chia cho ${k} được trung bình ${average}.`, 'done', {
    to: bestAt + k - 1,
    window: 'done',
    done: true,
  });
  result.at(-1)!.vars!['Cộng lại từng đoạn thì cần'] = (nums.length - k + 1) * k;
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'sliding-window-fixed', region: 'max-average' },
  inputs: [
    { id: 'nums', label: 'Mảng nums', hint: 'Từ 1 đến 8 số' },
    { id: 'k', label: 'Độ dài k', hint: 'Không quá số phần tử' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '2, 5, 1, 8, 3, 4, 7', k: '4' } },
    { label: 'Ca đặc biệt: toàn số âm', values: { nums: '-4, -1, -3, -2', k: '2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
