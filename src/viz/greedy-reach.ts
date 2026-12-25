import { InputError, readInts } from './core/input';
import type { DirectViz, Frame, Values } from './core/types';

const MOST = 8;

function show(values: Values): Frame {
  const reach = readInts(values, 'reach', MOST);
  if (!reach.length || reach.some((x) => x < 0)) throw new InputError('reach', 'Nhập ít nhất một số, không số nào âm.');
  const i = Math.min(Number(values.i), reach.length - 1);
  const until = (at: number) => Math.min(reach.length - 1, at + reach[at]!);
  const before = Math.max(-1, ...reach.slice(0, i).map((_, at) => until(at)));
  const far = Math.max(before, until(i));
  return {
    view: {
      rows: [
        {
          kind: 'array',
          id: 'reach',
          label: 'Mỗi trạm phủ sóng thêm mấy ô về bên phải',
          cells: reach.map((x, at) => ({ key: `r${at}`, text: String(x), mark: at === i ? 'now' : at <= far ? 'held' : undefined })),
          pointers: [
            { index: i, label: 'i' },
            { index: far, label: 'xa nhất' },
          ],
        },
      ],
    },
    note:
      far > before
        ? `Trạm ${i} phủ tới ô ${until(i)}${before >= 0 ? `, xa hơn mốc cũ là ${before}` : ''}. Dời mốc xa nhất tới đó.`
        : `Trạm ${i} chỉ phủ tới ô ${until(i)}, không hơn mốc cũ. Giữ nguyên mốc ${before}, khỏi nhớ trạm này.`,
    vars: { 'Xa nhất': far },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'reach', label: 'Tầm phủ của mỗi trạm', hint: `Tối đa ${MOST} số, không âm` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { reach: '2, 1, 3, 0, 1, 1, 0', i: '2' } },
    { label: 'Ca đặc biệt: có khoảng trống', values: { reach: '1, 0, 0, 2, 0, 0', i: '2' } },
  ],
  sliders: [{ id: 'i', label: 'Xét tới trạm', stops: Array.from({ length: MOST }, (_, i) => i) }],
  show,
} satisfies DirectViz as DirectViz;
