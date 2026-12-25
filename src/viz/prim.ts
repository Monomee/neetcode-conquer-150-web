import { BUILDINGS, networkRow, numbered, readLinks } from './core/network';
import type { Link } from './core/network';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const links = readLinks(values, 'links', { weighted: true });
  const names = numbered(links, 'links');
  const joined = new Set(['0']);
  const chosen = new Set<Link>();
  let total = 0;
  const result: Frame[] = [];
  const text = ({ from, to, weight }: Link) => `${from}-${to} giá ${weight}`;
  const push = (note: string, border: Link[], now?: Link) =>
    result.push({
      view: {
        rows: [
          networkRow(names, links, {
            id: 'graph',
            label: 'Số trên cạnh là giá kéo cáp',
            mark: (name) => (joined.has(name) ? 'done' : undefined),
            edge: (link) => (link === now ? 'now' : chosen.has(link) ? 'done' : border.includes(link) ? 'held' : undefined),
          }),
        ],
      },
      note,
      vars: { 'Đã nối': [...joined].join(', '), 'Tổng giá': total },
    });
  const borderOf = () => links.filter(({ from, to }) => joined.has(from) !== joined.has(to));

  push('Bắt đầu từ tòa 0. Chọn tòa nào làm gốc cũng ra cùng tổng.', []);
  for (let border = borderOf(); border.length; border = borderOf()) {
    push(`Có ${border.length} đoạn cáp đi từ vùng đã nối ra ngoài, tô xanh dương. Chỉ xét những đoạn này.`, border);
    const best = border.reduce((a, b) => (b.weight! < a.weight! ? b : a));
    const fresh = joined.has(best.from) ? best.to : best.from;
    joined.add(fresh);
    total += best.weight!;
    push(`Rẻ nhất là ${text(best)}. Kéo cáp, tòa ${fresh} vào vùng đã nối.`, border, best);
    chosen.add(best);
  }
  const lost = names.filter((name) => !joined.has(name));
  push(
    lost.length ? `Hết đoạn cáp đi ra ngoài, không nối được tòa ${lost.join(', ')}.` : `Đã nối ${names.length} tòa bằng ${chosen.size} đoạn cáp, tổng giá ${total}.`,
    [],
  );
  return result;
}

export default {
  kind: 'steps',
  inputs: [{ id: 'links', label: 'Các đoạn cáp, dạng a-b:giá', hint: 'Tối đa 10 đoạn, tòa từ 0 đến 6' }],
  presets: [
    { label: 'Sáu tòa nhà', values: { links: BUILDINGS } },
    { label: 'Ca đặc biệt: có tòa đứng riêng', values: { links: '0-1:3, 1-2:2, 0-2:4, 3-4:1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
