import { InputError } from './core/input';
import type { DirectViz, Frame, Values } from './core/types';

export const MAX_TIME = 12;
export type Span = { start: number; end: number };

/** Đọc các đoạn như "0-4, 2-7". */
export function readSpans(values: Values, field: string, most: number): Span[] {
  const parts = (values[field] ?? '').split(/[\s,]+/).filter(Boolean);
  if (parts.length > most) throw new InputError(field, `Nhập tối đa ${most} đoạn để hình đọc được.`);
  return parts.map((part) => {
    const [, start, end] = /^(\d{1,2})-(\d{1,2})$/.exec(part) ?? [];
    if (start === undefined) throw new InputError(field, `"${part}" chưa đúng dạng. Ví dụ đúng: 2-5.`);
    const span = { start: Number(start), end: Number(end) };
    if (span.start >= span.end || span.end > MAX_TIME) throw new InputError(field, `Đoạn ${part}: đầu phải nhỏ hơn cuối, và cuối không quá ${MAX_TIME}.`);
    return span;
  });
}

function show(values: Values): Frame {
  const spans = readSpans(values, 'spans', 5);
  if (!spans.length) throw new InputError('spans', 'Nhập ít nhất một đoạn.');
  const t = Number(values.t);
  const openAt = (time: number) => spans.filter(({ start, end }) => start <= time && time < end).length;
  const most = Math.max(...Array.from({ length: t + 1 }, (_, time) => openAt(time)));
  const name = (list: number[]) => list.map((i) => `đoạn ${i + 1}`).join(', ');
  const [closing, opening] = (['end', 'start'] as const).map((side) => spans.flatMap((span, i) => (span[side] === t ? [i] : [])));
  return {
    view: {
      rows: [
        {
          kind: 'spans',
          id: 'time',
          label: 'Vạch vàng quét từ trái sang phải',
          max: MAX_TIME,
          at: t,
          lanes: spans.map((span, i) => ({
            name: String(i + 1),
            bars: [{ key: `span${i}`, text: `${span.start}-${span.end}`, mark: t < span.start ? undefined : t < span.end ? 'held' : 'out', ...span }],
          })),
        },
      ],
    },
    note:
      closing!.length || opening!.length
        ? `Lúc ${t}: ${[closing!.length && `${name(closing!)} đóng, bớt ${closing!.length}`, opening!.length && `${name(opening!)} mở, thêm ${opening!.length}`].filter(Boolean).join('; ')}.`
        : `Lúc ${t}: không đoạn nào mở hay đóng, nên số đếm không đổi.`,
    vars: { 'Đang mở': openAt(t), 'Nhiều nhất tới giờ': most },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'spans', label: 'Các đoạn', hint: `Tối đa 5 đoạn, từ 0 đến ${MAX_TIME}` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { spans: '0-4, 2-7, 3-5, 8-11', t: '3' } },
    { label: 'Ca đặc biệt: nối đuôi nhau', values: { spans: '0-3, 3-6, 6-9', t: '3' } },
  ],
  sliders: [{ id: 't', label: 'Lúc', stops: Array.from({ length: MAX_TIME + 1 }, (_, i) => i) }],
  show,
} satisfies DirectViz as DirectViz;
