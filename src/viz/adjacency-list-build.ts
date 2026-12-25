import { InputError } from './core/input';
import { MAX_VERTICES, networkRow, numbered, readLinks, vertexKey } from './core/network';
import type { Link } from './core/network';
import type { BucketsRow, Cell, Frame, Mark, StepsViz, Values } from './core/types';

const MOST_NEIGHBORS = 5; // danh sách dài hơn thì tràn màn 360 px

export type Lists = { to: string; link: Link }[][];

export function connect(lists: Lists, link: Link) {
  lists[Number(link.from)]!.push({ to: link.to, link });
  lists[Number(link.to)]!.push({ to: link.from, link });
}

export function readLists(values: Values) {
  const links = readLinks(values, 'edges');
  const names = numbered(links, 'edges');
  const lists: Lists = names.map(() => []);
  for (const link of links) connect(lists, link);
  if (lists.some((list) => list.length > MOST_NEIGHBORS)) {
    throw new InputError('edges', `Mỗi đỉnh nối tối đa ${MOST_NEIGHBORS} đỉnh để hình đọc được.`);
  }
  return { links, names, lists };
}

export const listsRow = (
  names: string[],
  lists: Lists,
  mark: (at: string, to: string, link: Link) => Mark | undefined,
  head?: (at: string) => Mark | undefined,
): BucketsRow => ({
  kind: 'buckets',
  id: 'neighbors',
  label: 'neighbors: danh sách kề',
  incoming: false,
  buckets: names.map((name, i) => ({
    name,
    mark: head?.(name),
    chain: (lists[i] ?? []).map(({ to, link }): Cell => ({ key: `n${name}-${to}`, text: to, mark: mark(name, to, link), from: vertexKey(to) })),
  })),
});

function frames(values: Values): Frame[] {
  const { links, names } = readLists(values);
  const lists: Lists = names.map(() => []);
  const done = new Set<Link>();
  const result: Frame[] = [];
  const push = (note: string, line: string, now?: Link) =>
    result.push({
      view: {
        rows: [
          networkRow(names, links, {
            id: 'graph',
            label: 'Đồ thị',
            mark: (name) => (name === now?.from || name === now?.to ? 'now' : undefined),
            edge: (link) => (link === now ? 'now' : done.has(link) ? 'held' : undefined),
          }),
          listsRow(names, lists, (_at, _to, link) => (link === now ? 'now' : undefined)),
        ],
      },
      note,
      line,
    });

  push('Mỗi đỉnh có một List rỗng của riêng nó.', 'start');
  for (const link of links) {
    const { from, to } = link;
    connect(lists, link);
    push(`Cạnh ${from}-${to}: ghi ${to} vào danh sách của ${from}, và ghi ${from} vào danh sách của ${to}.`, 'add', link);
    done.add(link);
  }
  push(`Xong. ${links.length} cạnh thì có ${2 * links.length} ô, vì cạnh nào cũng ghi hai lần.`, 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'adjacency-list', region: 'build' },
  inputs: [{ id: 'edges', label: 'Các cạnh', hint: `Tối đa 10 cạnh, đỉnh từ 0 đến ${MAX_VERTICES - 1}` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { edges: '0-1, 0-2, 1-2, 2-3' } },
    { label: 'Ca đặc biệt: có đỉnh đứng một mình', values: { edges: '0-1, 1-3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
