import { isLeaf, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const result: Frame[] = [];
  const waiting = new Set<Tree>();
  const returned = new Map<Tree, number>();

  const push = (note: string, line: string, now?: Tree, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: 'Số bên cạnh là giá trị trả về cho cha',
            mark: (node) => (node === now ? 'now' : returned.has(node) ? 'done' : waiting.has(node) ? 'held' : undefined),
            badge: (node) => (returned.has(node) ? String(returned.get(node)) : ''),
          }),
        ],
      },
      note,
      line,
      vars,
    });

  const count = (node: Tree | null): number => {
    if (!node) return 0;
    if (isLeaf(node)) {
      returned.set(node, 1);
      push(`Nút ${node.val} không có con nào: đây là lá, trả về 1.`, 'leaf', node);
      return 1;
    }
    waiting.add(node);
    const missing = !node.left ? ' Con trái là null nên góp 0.' : !node.right ? ' Con phải là null nên góp 0.' : '';
    push(`Nút ${node.val} không phải lá. Nó hỏi hai con xem mỗi bên có bao nhiêu lá.${missing}`, 'add', node);
    const [a, b] = [count(node.left), count(node.right)];
    returned.set(node, a + b);
    push(`Nút ${node.val} nhận ${a} từ bên trái và ${b} từ bên phải, trả lên ${a + b}.`, 'add', node);
    return a + b;
  };
  const total = count(root);
  push(root ? `Gốc trả về ${total}: cả cây có ${total} lá.` : 'Cây rỗng: gốc là null nên trả về 0.', root ? 'add' : 'null', undefined, {
    'Trả về': total,
  });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'binary-tree-basics', region: 'count-leaves' },
  inputs: [{ id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút, viết null nếu thiếu con' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { tree: '1, 2, 3, 4, 5, null, 6' } },
    { label: 'Ca đặc biệt: chỉ có gốc', values: { tree: '7' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
