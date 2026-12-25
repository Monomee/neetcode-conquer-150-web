import { BUILDINGS, networkRow, numbered, readLinks } from './core/network';
import type { Link } from './core/network';
import type { Frame, Mark, StepsViz, Values } from './core/types';
import { Groups } from './union-find';

function frames(values: Values): Frame[] {
  const links = readLinks(values, 'links', { weighted: true, max: 9 }).sort((a, b) => a.weight! - b.weight!);
  const names = numbered(links, 'links');
  const groups = new Groups(names.length);
  const verdict = new Map<Link, Mark>();
  let total = 0;
  const result: Frame[] = [];
  const push = (note: string, line: string, now?: Link, vars: Frame['vars'] = {}) => {
    const mark = (link: Link): Mark | undefined => (link === now ? 'now' : verdict.get(link));
    result.push({
      view: {
        rows: [
          networkRow(names, links, {
            id: 'graph',
            label: 'Số trên cạnh là giá kéo cáp',
            mark: (name) => (name === now?.from || name === now?.to ? 'now' : undefined),
            edge: (link) => mark(link),
          }),
          {
            kind: 'array',
            id: 'edges',
            label: 'edges đã xếp, giá ở dưới',
            indexes: links.map(({ weight }) => String(weight)),
            cells: links.map((link) => ({ key: `cell${link.from}-${link.to}`, text: `${link.from}-${link.to}`, mark: mark(link) })),
          },
        ],
      },
      note,
      line,
      vars: { total, 'Số nhóm': groups.count, ...vars },
    });
  };

  push(`Xếp ${links.length} cạnh từ rẻ tới đắt. Mỗi đỉnh đang là một nhóm riêng.`, 'sort');
  for (const link of links) {
    const { from, to, weight } = link;
    if (groups.union(Number(from), Number(to))) {
      total += weight!;
      push(`Cạnh ${from}-${to} giá ${weight}: ${from} và ${to} khác nhóm. Nhận, hai nhóm nhập làm một.`, 'take', link);
      verdict.set(link, 'done');
    } else {
      push(`Cạnh ${from}-${to} giá ${weight}: ${from} và ${to} đã cùng nhóm, nối thêm là khép vòng. Loại.`, 'skip', link);
      verdict.set(link, 'wrong');
    }
  }
  const ok = groups.count === 1;
  push(ok ? `Còn một nhóm: mọi đỉnh đã nối, tổng giá ${total}.` : `Còn ${groups.count} nhóm rời nhau: không nối được hết.`, 'done', undefined, { 'Trả về': ok ? total : -1 });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'kruskal', region: 'kruskal' },
  inputs: [{ id: 'links', label: 'Các đoạn cáp, dạng a-b:giá', hint: 'Tối đa 9 đoạn, tòa từ 0 đến 6' }],
  presets: [
    { label: 'Sáu tòa nhà', values: { links: BUILDINGS } },
    { label: 'Ca đặc biệt: có tòa đứng riêng', values: { links: '0-1:3, 1-2:2, 0-2:4, 3-4:1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
