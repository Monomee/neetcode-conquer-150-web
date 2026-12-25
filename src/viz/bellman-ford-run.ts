import { farText, SAMPLE } from './bellman-ford';
import { linkKey, networkRow, numbered, readLinks } from './core/network';
import type { Link } from './core/network';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const links = readLinks(values, 'links', { directed: true, weighted: true, max: 9 });
  const names = numbered(links, 'links');
  const dist = names.map((_, i) => (i ? Infinity : 0));
  const result: Frame[] = [];
  const push = (note: string, line: string, now?: Link, vars: Frame['vars'] = {}, bad = false) =>
    result.push({
      view: {
        rows: [
          networkRow(names, links, {
            id: 'graph',
            label: 'Bắt đầu từ đỉnh 0',
            directed: true,
            mark: (name) => (name === now?.to ? (bad ? 'wrong' : 'now') : name === now?.from ? 'held' : undefined),
            edge: (link) => (link === now ? (bad ? 'wrong' : 'now') : undefined),
          }),
          {
            kind: 'array',
            id: 'dist',
            label: 'dist',
            cells: dist.map((x, i) => ({ key: `d${i}`, text: farText(x), mark: String(i) === now?.to ? (bad ? 'wrong' : 'now') : String(i) === now?.from ? 'held' : undefined })),
          },
        ],
      },
      note,
      line,
      vars,
    });

  push('Đỉnh 0 cách chính nó 0, các đỉnh khác chưa tới được.', 'start');
  for (let round = 1; round < names.length; round++) {
    let changed = false;
    for (const link of links) {
      const [from, to] = [Number(link.from), Number(link.to)];
      const next = dist[from]! + link.weight!;
      if (next >= dist[to]!) continue;
      const before = dist[to]!;
      dist[to] = next;
      changed = true;
      push(`Vòng ${round}, cạnh ${linkKey(link).slice(1)}: ${dist[from]} + ${link.weight! < 0 ? `(${link.weight})` : link.weight} = ${next}, nhỏ hơn ${farText(before)}. Giảm xuống.`, 'relax', link, { round });
    }
    if (!changed) push(`Vòng ${round}: xét hết ${links.length} cạnh mà không đỉnh nào giảm.`, 'relax', undefined, { round });
  }
  const cycle = links.find(({ from, to, weight }) => dist[Number(from)]! + weight! < dist[Number(to)]!);
  if (cycle) push(`Đã đủ ${names.length - 1} vòng mà cạnh ${cycle.from}-${cycle.to} vẫn giảm được nữa: có chu trình âm, đi mãi thì rẻ mãi.`, 'cycle', cycle, { 'Trả về': 'null' }, true);
  else push('Vòng kiểm tra không thấy cạnh nào giảm được nữa: kết quả đã chắc chắn.', 'done', undefined, { 'Trả về': dist.map(farText).join(', ') });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'bellman-ford', region: 'bellman' },
  inputs: [{ id: 'links', label: 'Các cạnh, dạng a-b:giá', hint: 'Tối đa 9 cạnh, xét theo thứ tự này' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { links: SAMPLE } },
    { label: 'Ca đặc biệt: chu trình âm', values: { links: '0-1:1, 1-2:-3, 2-1:1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
