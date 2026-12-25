import type { DirectViz, Frame, Values } from './core/types';

const A = { start: 3, end: 8 };
const MAX = 12;

function show(values: Values): Frame {
  const b = { start: Number(values.s), end: Number(values.e) + 1 };
  const first = A.start < b.end;
  const second = b.start < A.end;
  const meet = first && second;
  const common = { start: Math.max(A.start, b.start), end: Math.min(A.end, b.end) };
  const yes = (ok: boolean) => (ok ? 'đúng' : 'sai');
  return {
    view: {
      rows: [
        {
          kind: 'spans',
          id: 'time',
          label: 'Kéo trên làn b để vẽ lại đoạn b',
          max: MAX,
          drag: 1,
          lanes: [
            { name: 'a', bars: [{ key: 'a', text: `${A.start}-${A.end}`, mark: 'held', ...A }] },
            { name: 'b', bars: [{ key: 'b', text: `${b.start}-${b.end}`, mark: 'now', ...b }] },
            { name: 'giao', bars: meet ? [{ key: 'both', text: `${common.start}-${common.end}`, mark: 'done', ...common }] : [] },
          ],
        },
      ],
    },
    note: meet
      ? `Giao từ ${common.start} tới ${common.end}: lấy đầu lớn hơn và cuối nhỏ hơn.`
      : common.start === common.end
        ? `Hai đoạn chỉ chạm nhau ở ${common.start}. Ở đây không tính là giao, đề khác có thể tính.`
        : `Đoạn ${b.start >= A.end ? 'a hết rồi b mới bắt đầu' : 'b hết rồi a mới bắt đầu'}, nên không giao.`,
    vars: { [`a.start < b.end: ${A.start} < ${b.end}`]: yes(first), [`b.start < a.end: ${b.start} < ${A.end}`]: yes(second), 'Giao nhau': meet ? 'có' : 'không' },
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'Chồng một phần', values: { s: '6', e: '10' } },
    { label: 'Nằm gọn bên trong', values: { s: '4', e: '5' } },
    { label: 'Ca đặc biệt: chạm mép', values: { s: '8', e: '10' } },
  ],
  range: {
    row: 'time',
    start: { id: 's', label: 'Đầu b', hint: '' },
    end: { id: 'e', label: 'Cuối b', hint: '' },
    size: () => MAX,
  },
  show,
} satisfies DirectViz as DirectViz;
