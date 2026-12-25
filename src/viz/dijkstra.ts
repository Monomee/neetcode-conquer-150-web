import { networkRow, numbered, readLinks } from './core/network';
import type { Link } from './core/network';
import type { Frame, Mark, StepsViz, Values } from './core/types';

type Entry = { key: string; node: string; total: number };
const show = (x: number) => (x === Infinity ? '∞' : String(x));

function frames(values: Values): Frame[] {
  const links = readLinks(values, 'links', { directed: true, weighted: true, max: 9 });
  const names = numbered(links, 'links');
  const dist = new Map(names.map((name) => [name, name === '0' ? 0 : Infinity]));
  const settled = new Set<string>();
  const via = new Map<string, Link>(); // cạnh cuối của đường ngắn nhất đang biết
  const missed: string[] = [];
  let heap: Entry[] = [{ key: 'h0', node: '0', total: 0 }];
  let made = 1;
  const result: Frame[] = [];

  const push = (note: string, now?: string, looking: Link[] = [], vars: Frame['vars'] = {}) => {
    const mark = (name: string): Mark | undefined =>
      name === now ? 'now' : missed.includes(name) ? 'wrong' : settled.has(name) ? 'done' : dist.get(name)! < Infinity ? 'held' : undefined;
    result.push({
      view: {
        rows: [
          networkRow(names, links, {
            id: 'graph',
            label: 'Khoảng cách từ đỉnh 0 ghi cạnh mỗi đỉnh',
            directed: true,
            mark,
            badge: (name) => show(dist.get(name)!),
            edge: (link) => (looking.includes(link) ? 'now' : via.get(link.to) === link ? (settled.has(link.to) ? 'done' : 'held') : undefined),
          }),
          {
            kind: 'array',
            id: 'heap',
            label: 'heap, ghi đỉnh:tổng, tổng nhỏ ra trước',
            indexes: heap.length ? heap.map((_, i) => (i ? '' : 'đỉnh')) : [''],
            cells: heap.length ? heap.map(({ key, node, total }, i) => ({ key, text: `${node}:${total}`, mark: total > dist.get(node)! ? 'out' : i ? undefined : 'held' })) : [null],
          },
        ],
      },
      note,
      vars: { 'Đã chốt': [...settled].join(', ') || 'chưa có', ...vars },
    });
  };

  push('Đỉnh 0 cách chính nó 0. Mọi đỉnh khác tạm ghi vô cực.');
  while (heap.length) {
    const { node, total } = heap.shift()!;
    if (total > dist.get(node)! || settled.has(node)) {
      push(`Lấy ra ${node}:${total}, nhưng đã biết đường tới ${node} chỉ tốn ${dist.get(node)}. Đây là bản cũ, bỏ qua.`, node);
      continue;
    }
    settled.add(node);
    const out = links.filter(({ from }) => from === node);
    const said: string[] = [];
    for (const link of out) {
      const next = total + link.weight!;
      const old = dist.get(link.to)!;
      if (next >= old) said.push(`${link.to} giữ ${old}`);
      else if (settled.has(link.to)) {
        missed.push(link.to);
        said.push(`${link.to} đã chốt ${old} mà giờ lại có đường ${next}`);
      } else {
        dist.set(link.to, next);
        via.set(link.to, link);
        heap.push({ key: `h${made++}`, node: link.to, total: next });
        said.push(`${link.to} ${old === Infinity ? 'thành' : `từ ${old} xuống`} ${next}`);
      }
    }
    heap = heap.sort((a, b) => a.total - b.total);
    push(`Chốt ${node} với tổng ${total}, nhỏ nhất trong heap. ${said.length ? `Nhìn các cạnh đi ra: ${said.join('; ')}.` : 'Không có cạnh nào đi ra.'}`, node, out);
  }
  push(
    missed.length
      ? `Kết quả sai ở đỉnh ${missed.join(', ')}: có cạnh âm nên đường tới sau lại rẻ hơn đường đã chốt.`
      : 'Heap rỗng: đỉnh nào tới được cũng đã chốt.',
    undefined,
    [],
    { 'Khoảng cách': names.map((name) => show(dist.get(name)!)).join(', ') },
  );
  return result;
}

export default {
  kind: 'steps',
  inputs: [{ id: 'links', label: 'Các đường một chiều, dạng a-b:giá', hint: 'Tối đa 9 đường, đỉnh từ 0 đến 6' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { links: '0-1:4, 0-2:1, 2-1:2, 1-3:5, 2-3:8, 3-4:3' } },
    { label: 'Ca đặc biệt: có cạnh âm', values: { links: '0-1:2, 0-2:4, 2-1:-3, 1-3:1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
