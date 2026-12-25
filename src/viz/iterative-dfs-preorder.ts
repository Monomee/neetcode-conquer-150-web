import { levels, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';
import { lyingStack } from './iterative-dfs';

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const room = levels(root) + 1;
  const result: Frame[] = [];
  const stack: Tree[] = root ? [root] : [];
  const seen: Tree[] = [];

  const push = (note: string, line: string, now?: Tree) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: 'Cây',
            mark: (node) => (node === now ? 'now' : seen.includes(node) ? 'done' : stack.includes(node) ? 'held' : undefined),
          }),
          lyingStack('stack', 'stack, đỉnh bên phải', stack, room),
        ],
      },
      note,
      line,
      vars: { 'Đã ghi': seen.map(({ val }) => val).join(', ') || 'chưa có' },
    });

  push(root ? 'Cho gốc vào stack.' : 'Cây rỗng nên stack rỗng, không có gì để duyệt.', 'start');
  while (stack.length > 0) {
    const node = stack.pop()!;
    seen.push(node);
    push(`Lấy ${node.val} ở đỉnh ra, ghi ngay.`, 'pop', node);
    const [left, right] = [node.left, node.right];
    if (right) stack.push(right);
    if (left) stack.push(left);
    if (left && right) push(`Đẩy ${right.val} trước, ${left.val} sau. ${left.val} nằm trên nên sẽ ra trước.`, 'push', node);
    else if (left ?? right) push(`Chỉ có một con: đẩy ${(left ?? right)!.val} vào.`, 'push', node);
  }
  if (root) push('Stack rỗng: đã đi hết cây.', 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'iterative-dfs', region: 'preorder' },
  inputs: [{ id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { tree: '4, 2, 6, 1, 3, 5, 7' } },
    { label: 'Ca đặc biệt: lệch trái', values: { tree: '3, 2, null, 1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
