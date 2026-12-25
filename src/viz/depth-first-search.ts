import { InputError, readInt } from './core/input';
import { inorder, isLeaf, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';

const ORDERS = [
  { line: 'pre', name: 'Duyệt trước (preorder)', when: 'ngay khi tới, trước cả hai con' },
  { line: 'in', name: 'Duyệt giữa (inorder)', when: 'sau khi xong bên trái, trước khi sang bên phải' },
  { line: 'post', name: 'Duyệt sau (postorder)', when: 'sau khi cả hai con đã xong' },
];

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const order = readInt(values, 'order');
  if (order < 1 || order > 3) throw new InputError('order', 'order là 1, 2 hoặc 3.');
  const { line, name, when } = ORDERS[order - 1]!;
  const total = inorder(root).length;
  const seen: Tree[] = [];
  const open = new Set<Tree>();
  const result: Frame[] = [];

  const push = (note: string, at: string, now?: Tree) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: name,
            mark: (node) => (node === now ? 'now' : seen.includes(node) ? 'done' : open.has(node) ? 'held' : undefined),
          }),
          {
            kind: 'array',
            id: 'order',
            label: 'Thứ tự đã ghi',
            cells: Array.from({ length: total }, (_, i) => {
              const node = seen[i];
              return node ? { key: `seen-${node.key}`, text: String(node.val), from: node.key } : null;
            }),
          },
        ],
      },
      note,
      line: at,
    });

  const visit = (node: Tree | null) => {
    if (!node) return;
    open.add(node);
    const moments: [string, string][] = [
      ['pre', `Tới nút ${node.val} lần đầu`],
      ['in', node.left ? `Xong bên trái, về lại nút ${node.val}` : `Bên trái nút ${node.val} không có gì`],
      ['post', node.right ? `Xong bên phải, về lại nút ${node.val} lần cuối` : `Bên phải nút ${node.val} không có gì`],
    ];
    moments.forEach(([moment, text], i) => {
      if (moment === line) {
        seen.push(node);
        push(`${isLeaf(node) ? `Nút ${node.val} là lá` : text}. Ghi ${node.val}: ${when}.`, moment, node);
      } else if ((moment === 'pre' && !isLeaf(node)) || (moment === 'in' && node.left && node.right)) {
        push(`${text}. Chưa phải lúc ghi, đi tiếp.`, moment, node);
      }
      if (i === 0) visit(node.left);
      if (i === 1) visit(node.right);
    });
    open.delete(node);
  };
  visit(root);
  push(total ? `Xong. Thứ tự: ${seen.map(({ val }) => val).join(', ')}.` : 'Cây rỗng nên không ghi gì.', line);
  return result;
}

const TREE = '4, 2, 6, 1, 3, 5, 7';

export default {
  kind: 'steps',
  sample: { file: 'depth-first-search', region: 'orders' },
  inputs: [
    { id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút' },
    { id: 'order', label: 'Kiểu duyệt', hint: '1 trước, 2 giữa, 3 sau' },
  ],
  presets: [
    { label: 'Duyệt trước', values: { tree: TREE, order: '1' } },
    { label: 'Duyệt giữa', values: { tree: TREE, order: '2' } },
    { label: 'Duyệt sau', values: { tree: TREE, order: '3' } },
    { label: 'Ca đặc biệt: cây lệch', values: { tree: '1, null, 2, 3', order: '2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
