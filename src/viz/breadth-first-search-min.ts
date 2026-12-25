import { inorder, isLeaf, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const result: Frame[] = [];
  const queue: Tree[] = root ? [root] : [];
  const visited = new Set<Tree>();
  let depth = 1;

  const push = (note: string, line: string, now?: Tree, found = false, vars: Frame['vars'] = { depth }) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: 'Cây',
            mark: (node) =>
              node === now ? (found ? 'done' : 'now') : visited.has(node) ? 'out' : queue.includes(node) ? 'held' : undefined,
          }),
        ],
      },
      note,
      line,
      vars,
    });

  if (!root) {
    push('Cây rỗng có độ sâu 0.', 'empty', undefined, false, { 'Trả về': 0 });
    return result;
  }
  push('Bắt đầu từ gốc, depth = 1.', 'start');
  for (;;) {
    for (let i = queue.length; i > 0; i--) {
      const node = queue.shift()!;
      if (isLeaf(node)) {
        const skipped = inorder(root).length - visited.size - 1;
        push(
          `Nút ${node.val} là lá, và mọi tầng trên nó đã xét hết. Trả về ${depth} luôn${skipped ? `, khỏi ghé ${skipped} nút còn lại` : ''}.`,
          'leaf',
          node,
          true,
          { depth, 'Trả về': depth, 'Đã ghé': visited.size + 1 },
        );
        return result;
      }
      queue.push(...[node.left, node.right].filter((child) => child !== null));
      push(`Nút ${node.val} không phải lá. Cho các con của nó vào hàng đợi.`, 'take', node);
      visited.add(node);
    }
    depth++;
    push(`Tầng này không có lá nào. Xuống tầng ${depth}.`, 'deeper');
  }
}

export default {
  kind: 'steps',
  sample: { file: 'breadth-first-search', region: 'min-depth' },
  inputs: [{ id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { tree: '5, 3, 8, 1, 4, null, null, 0' } },
    { label: 'Ca đặc biệt: gốc chỉ có một con', values: { tree: '1, null, 2, null, 3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
