import { listsRow, readLists } from './adjacency-list-build';
import { InputError, readInt } from './core/input';
import { networkRow } from './core/network';
import type { Link } from './core/network';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const { links, names, lists } = readLists(values);
  const from = String(readInt(values, 'from'));
  if (!names.includes(from)) throw new InputError('from', `Đỉnh ${from} không có trong đồ thị.`);
  if (!['1', '2'].includes(values.method ?? '')) throw new InputError('method', 'Gõ 1 để chạy BFS, 2 để chạy DFS.');
  const bfs = values.method === '1';
  const visited = new Set([from]);
  const order: string[] = [];
  const used = new Set<Link>();
  const waiting = [from]; // hàng đợi của BFS, hoặc call stack của DFS
  const result: Frame[] = [];

  const push = (note: string, now?: string, fresh: string[] = []) =>
    result.push({
      view: {
        rows: [
          networkRow(names, links, {
            id: 'graph',
            label: bfs ? 'BFS: lan đều ra xung quanh' : 'DFS: đi sâu hết mức rồi mới lùi',
            mark: (name) => (name === now ? 'now' : waiting.includes(name) ? 'held' : visited.has(name) ? 'done' : undefined),
            edge: (link) => (used.has(link) ? 'held' : undefined),
          }),
          listsRow(
            names,
            lists,
            (at, to) => (at !== now ? undefined : fresh.includes(to) ? 'now' : visited.has(to) ? 'out' : undefined),
            (at) => (at === now ? 'now' : visited.has(at) ? 'done' : undefined),
          ),
        ],
      },
      note,
      vars: { [bfs ? 'Hàng đợi' : 'Call stack']: waiting.join(bfs ? ', ' : ' → ') || 'rỗng', 'Thứ tự ghé': order.join(', ') || 'chưa có' },
    });

  if (bfs) {
    push(`Đánh dấu ${from} rồi cho vào hàng đợi.`);
    while (waiting.length) {
      const node = waiting.shift()!;
      order.push(node);
      const fresh = lists[Number(node)]!.filter(({ to }) => !visited.has(to));
      for (const { to, link } of fresh) {
        visited.add(to);
        used.add(link);
        waiting.push(to);
      }
      const names = fresh.map(({ to }) => to);
      push(
        `Lấy ${node} ra, đọc danh sách của nó. ${names.length ? `Chưa thăm: ${names.join(', ')}. Đánh dấu ngay rồi cho vào hàng đợi.` : 'Hàng xóm nào cũng thăm rồi.'}`,
        node,
        names,
      );
    }
  } else {
    const visit = (node: string) => {
      order.push(node);
      const list = lists[Number(node)]!;
      const next = list.find(({ to }) => !visited.has(to))?.to;
      push(`Tới ${node}, đánh dấu. ${next ? `Hàng xóm đầu tiên chưa thăm là ${next}: đi luôn.` : 'Hàng xóm nào cũng thăm rồi: lùi lại.'}`, node, next ? [next] : []);
      for (const { to, link } of list) {
        if (visited.has(to)) continue;
        visited.add(to);
        used.add(link);
        waiting.push(to);
        visit(to);
        waiting.pop();
      }
    };
    visit(from);
    waiting.pop();
  }
  const missed = names.filter((name) => !visited.has(name));
  push(
    missed.length
      ? `Hết việc. Không có đường từ ${from} tới ${missed.join(', ')}.`
      : `Hết việc. Từ ${from} tới được mọi đỉnh, mỗi đỉnh ghé đúng một lần.`,
  );
  return result;
}

export default {
  kind: 'steps',
  inputs: [
    { id: 'edges', label: 'Các cạnh', hint: 'Tối đa 10 cạnh' },
    { id: 'from', label: 'Đỉnh bắt đầu', hint: 'Một số' },
    { id: 'method', label: 'Cách đi', hint: '1 là BFS, 2 là DFS' },
  ],
  presets: [
    { label: 'BFS', values: { edges: '0-1, 0-2, 1-3, 2-4, 3-5, 4-5', from: '0', method: '1' } },
    { label: 'DFS', values: { edges: '0-1, 0-2, 1-3, 2-4, 3-5, 4-5', from: '0', method: '2' } },
    { label: 'Ca đặc biệt: hai phần rời nhau', values: { edges: '0-1, 1-2, 3-4', from: '0', method: '1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
