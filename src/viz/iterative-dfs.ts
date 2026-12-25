import { inorder, levels, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { ArrayRow, Frame, StepsViz, Values } from './core/types';

/** Chồng nằm ngang, đỉnh ở bên phải. Dùng chung với bản duyệt trước. */
export const lyingStack = (id: string, label: string, items: Tree[], room: number, top?: Tree): ArrayRow => ({
  kind: 'array',
  id,
  label,
  indexes: Array(room).fill(''),
  cells: Array.from({ length: room }, (_, i) => {
    const node = items[i];
    return node ? { key: `${id}-${node.key}`, text: String(node.val), mark: node === top ? 'now' : 'held', from: node.key } : null;
  }),
});

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const room = Math.max(1, levels(root));
  const result: Frame[] = [];
  const stack: Tree[] = [];
  const seen: Tree[] = [];
  const parent = new Map<Tree, Tree>();
  for (const node of inorder(root)) for (const child of [node.left, node.right]) if (child) parent.set(child, node);
  // Bản đệ quy đang đứng ở `node` thì call stack là cả đường từ gốc xuống nó.
  const callStack = (node: Tree | undefined): Tree[] => (node ? [...callStack(parent.get(node)), node] : []);

  const push = (note: string, line: string, now?: Tree) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: 'Cây',
            mark: (node) => (node === now ? 'now' : seen.includes(node) ? 'done' : stack.includes(node) ? 'held' : undefined),
          }),
          lyingStack('calls', 'Call stack nếu viết đệ quy, đỉnh bên phải', callStack(now), room, now),
          lyingStack('stack', 'stack tự giữ, đỉnh bên phải', stack, room, now),
        ],
      },
      note,
      line,
      vars: { 'Đã ghi': seen.map(({ val }) => val).join(', ') || 'chưa có' },
    });

  let node = root;
  push(root ? 'Bắt đầu ở gốc. Cả hai chồng đều rỗng.' : 'Cây rỗng nên không có gì để duyệt.', 'start');
  while (node || stack.length > 0) {
    while (node) {
      stack.push(node);
      push(`Đẩy ${node.val} vào stack để lát quay lại, rồi đi sang trái.`, 'push', node);
      node = node.left;
    }
    const top: Tree = stack.pop()!;
    seen.push(top);
    push(`Hết đường bên trái. Lấy ${top.val} ở đỉnh ra và ghi lại.`, 'pop', top);
    if (top.right) push(`Sang bên phải của ${top.val}. Stack không cần giữ ${top.val} nữa, còn call stack thì vẫn giữ.`, 'right', top);
    node = top.right;
  }
  if (root) push('Không còn nút đang đứng, stack cũng rỗng: xong.', 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'iterative-dfs', region: 'inorder' },
  inputs: [{ id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { tree: '4, 2, 6, 1, 3, 5' } },
    { label: 'Ca đặc biệt: lệch phải', values: { tree: '1, null, 2, null, 3, null, 4' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
