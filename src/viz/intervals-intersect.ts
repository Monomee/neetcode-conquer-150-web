import { InputError } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';
import { MAX_TIME, readSpans } from './intervals-sweep';
import type { Span } from './intervals-sweep';

function readSchedule(values: Values, field: string): Span[] {
  const spans = readSpans(values, field, 4);
  if (spans.some(({ start }, i) => i > 0 && start < spans[i - 1]!.end)) {
    throw new InputError(field, 'Các đoạn trong một lịch phải xếp từ sớm tới muộn và không chồng nhau.');
  }
  return spans;
}
const write = ({ start, end }: Span) => `${start}-${end}`;

function frames(values: Values): Frame[] {
  const a = readSchedule(values, 'a');
  const b = readSchedule(values, 'b');
  let i = 0;
  let j = 0;
  const found: Span[] = [];
  const result: Frame[] = [];
  const push = (note: string, line: string, vars: Frame['vars'] = {}) => {
    const lane = (name: string, spans: Span[], at: number) => ({
      name,
      bars: spans.map((span, k) => ({ key: `${name}${k}`, text: write(span), mark: k < at ? ('out' as const) : k === at && line !== 'done' ? ('now' as const) : undefined, ...span })),
    });
    result.push({
      view: {
        rows: [
          {
            kind: 'spans',
            id: 'time',
            label: 'Giờ rảnh của hai người',
            max: MAX_TIME,
            lanes: [lane('a', a, i), lane('b', b, j), { name: 'giao', bars: found.map((span) => ({ key: `both${span.start}`, text: write(span), mark: 'done', ...span })) }],
          },
        ],
      },
      note,
      line,
      vars: { i, j, ...vars },
    });
  };

  push('Mỗi lịch một con trỏ, đứng ở đoạn sớm nhất.', 'start');
  while (i < a.length && j < b.length) {
    const [x, y] = [a[i]!, b[j]!];
    const start = Math.max(x.start, y.start);
    const end = Math.min(x.end, y.end);
    if (start < end) {
      found.push({ start, end });
      push(`Đầu lớn hơn là ${start}, cuối nhỏ hơn là ${end}: cả hai cùng rảnh từ ${start} tới ${end}.`, 'add', { start, end });
    } else push(`Đầu lớn hơn là ${start}, cuối nhỏ hơn là ${end}: không có lúc nào chung.`, 'meet', { start, end });
    const dropA = x.end < y.end;
    if (dropA) i++;
    else j++;
    push(
      `Đoạn ${dropA ? write(x) : write(y)} của ${dropA ? 'a' : 'b'} hết ${x.end === y.end ? 'không muộn hơn đoạn kia' : 'trước'}, không giao thêm được với ai nữa: bỏ qua.`,
      'next',
    );
  }
  push(`Một lịch đã hết đoạn: dừng. Có ${found.length} khoảng cùng rảnh.`, 'done', { 'Trả về': found.map(write).join(', ') || 'rỗng' });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'intervals', region: 'intersect' },
  inputs: [
    { id: 'a', label: 'a', hint: `Tối đa 4 đoạn, từ 0 đến ${MAX_TIME}` },
    { id: 'b', label: 'b', hint: 'Xếp từ sớm tới muộn' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { a: '0-2, 4-8, 9-12', b: '1-5, 7-10' } },
    { label: 'Ca đặc biệt: chỉ chạm mép', values: { a: '0-3, 6-8', b: '3-6' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
