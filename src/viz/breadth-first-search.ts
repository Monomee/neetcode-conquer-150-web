import { inorder, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';

const show = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',');

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const total = inorder(root).length;
  const result: Frame[] = [];
  const queue: Tree[] = [];
  const visited = new Set<Tree>();
  const averages: string[] = [];
  let left = 0; // số nút của tầng này còn trong hàng đợi

  const push = (note: string, line: string, now?: Tree) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: 'Cây',
            mark: (node) =>
              node === now ? 'now' : visited.has(node) ? 'done' : queue.indexOf(node) >= 0 && queue.indexOf(node) < left ? 'held' : undefined,
          }),
          {
            kind: 'array',
            id: 'queue',
            label: 'Hàng đợi: ra bên trái, vào bên phải',
            indexes: Array(total).fill(''),
            cells: Array.from({ length: Math.max(1, total) }, (_, i) => {
              const node = queue[i];
              return node ? { key: `queue-${node.key}`, text: String(node.val), mark: i < left ? 'held' : undefined, from: node.key } : null;
            }),
            window: left > 0 ? { from: 0, to: left - 1, mark: 'held' } : undefined,
          },
        ],
      },
      note,
      line,
      vars: { 'Trung bình': averages.join('; ') || 'chưa có' },
    });

  if (root) queue.push(root);
  push(root ? 'Cho gốc vào hàng đợi.' : 'Cây rỗng: hàng đợi rỗng ngay từ đầu, không có tầng nào.', 'start');
  while (queue.length > 0) {
    const size = queue.length;
    left = size;
    let sum = 0;
    push(`Hàng đợi đang có đúng ${size} nút, tất cả cùng một tầng. Chốt size = ${size} trước khi thêm nút mới.`, 'size');
    for (let i = 0; i < size; i++) {
      const node = queue.shift()!;
      left--;
      sum += node.val;
      const children = [node.left, node.right].filter((child) => child !== null);
      queue.push(...children);
      push(
        `Lấy ${node.val} ra. ${
          children.length ? `Cho ${children.map(({ val }) => val).join(' và ')} vào cuối: đó là tầng sau, nằm ngoài khung.` : 'Nó không có con nào.'
        }`,
        'take',
        node,
      );
      visited.add(node);
    }
    averages.push(show(sum / size));
    push(`Xong ${size} nút của tầng này. Trung bình là ${sum} / ${size} = ${averages.at(-1)}.`, 'level');
  }
  if (root) push('Hàng đợi rỗng: đã đi hết cây.', 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'breadth-first-search', region: 'averages' },
  inputs: [{ id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { tree: '3, 9, 20, 5, null, 15, 7' } },
    { label: 'Ca đặc biệt: mỗi tầng một nút', values: { tree: '1, null, 2, 3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
