import { branchLevels, branchRow } from './core/branch';
import type { Branch } from './core/branch';
import { linkKey, MAX_VERTICES, networkRow, numbered, readLinks, togglePair } from './core/network';
import type { DirectViz, Frame, GraphRow, Mark, Values } from './core/types';

/** `sized` là nối theo cỡ, `compress` là nén đường. Tắt được từng thứ để so sánh. */
export class Groups {
  parent: number[];
  size: number[];
  count: number;
  constructor(
    n: number,
    private sized = true,
    private compress = true,
  ) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = Array<number>(n).fill(1);
    this.count = n;
  }

  /** `jump` được gọi mỗi khi một đỉnh nhảy lên treo vào ông của nó. */
  find(x: number, jump?: (x: number) => void): number {
    const { parent } = this;
    while (parent[x] !== x) {
      const up = parent[x]!;
      if (this.compress && parent[up] !== up) {
        parent[x] = parent[up]!;
        jump?.(x);
      }
      x = parent[x]!;
    }
    return x;
  }

  /** Nối hai gốc. Trả về false nếu đã chung gốc. */
  union(a: number, b: number): boolean {
    a = this.find(a);
    b = this.find(b);
    if (a === b) return false;
    if (this.sized && this.size[a]! < this.size[b]!) [a, b] = [b, a];
    this.parent[b] = a;
    this.size[a]! += this.size[b]!;
    this.count--;
    return true;
  }
}

/** Mỗi nhóm là một cây, gốc ở trên cùng. */
export function forestRow(parent: number[], mark: (x: number) => Mark | undefined, least = 3): GraphRow {
  const grow = (x: number): Branch => ({
    key: `t${x}`,
    text: String(x),
    children: parent.flatMap((up, child) => (up === x && child !== x ? [grow(child)] : [])),
  });
  const roots = parent.flatMap((up, x) => (up === x ? [grow(x)] : []));
  return branchRow(roots, {
    id: 'forest',
    label: 'Cây cha con, gốc ở trên cùng là đại diện',
    rows: Math.max(least, branchLevels(roots)),
    columns: parent.length,
    mark: ({ key }) => mark(Number(key.slice(1))),
  });
}

function show(values: Values): Frame {
  const links = readLinks(values, 'links');
  const names = numbered(links, 'links', MAX_VERTICES);
  const groups = new Groups(names.length, values.tricks !== '0', values.tricks === '2');
  const extra = new Set<string>();
  for (const link of links) if (!groups.union(Number(link.from), Number(link.to))) extra.add(linkKey(link));

  const root = (x: number): number => (groups.parent[x] === x ? x : root(groups.parent[x]!)); // chỉ nhìn, không nén
  const last = links.at(-1);
  const merged = last && root(Number(last.from));
  const mark = (x: number): Mark | undefined =>
    String(x) === values.from ? 'now' : merged !== undefined && root(x) === merged ? 'held' : undefined;
  const forest = forestRow(groups.parent, mark);
  const height = 1 + Math.max(...forest.nodes.map(({ y }) => y));
  return {
    view: {
      rows: [
        networkRow(names, links, {
          id: 'graph',
          label: 'Bấm hai đỉnh để nối',
          mark: (name) => mark(Number(name)),
          edge: (link) => (extra.has(linkKey(link)) ? 'wrong' : undefined),
        }),
        forest,
      ],
    },
    note: values.from
      ? `Đang chọn ${values.from}. Bấm đỉnh thứ hai để nối, hoặc để bỏ cạnh đã có.`
      : !last
        ? 'Chưa nối gì: mỗi đỉnh là một nhóm, tự làm đại diện của mình.'
        : extra.has(linkKey(last))
          ? `${last.from} và ${last.to} đã chung gốc ${merged}. Cạnh này thừa, nó tạo ra chu trình.`
          : `Vừa nối ${last.from} với ${last.to}: hai nhóm hợp làm một, đại diện chung là ${merged}.`,
    vars: { 'Số nhóm': groups.count, 'Cây cao nhất': `${height} tầng` },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'links', label: 'Các cạnh, nối theo thứ tự', hint: `Tối đa 10 cạnh, đỉnh từ 0 đến ${MAX_VERTICES - 1}` }],
  presets: [
    { label: 'Không mẹo nào', values: { links: '0-1, 2-3, 0-2, 4-3', tricks: '0', from: '' } },
    { label: 'Nối theo cỡ', values: { tricks: '1', from: '' } },
    { label: 'Thêm nén đường', values: { tricks: '2', from: '' } },
    { label: 'Ca đặc biệt: cạnh thừa', values: { links: '0-1, 1-2, 0-2', tricks: '2', from: '' } },
  ],
  pick: (values, key) => togglePair(values, 'links', key.replace(/^t/, 'v')),
  show,
} satisfies DirectViz as DirectViz;
