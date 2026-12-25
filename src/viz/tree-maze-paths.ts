import { readInt } from './core/input';
import { isLeaf, levels, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';
import { pathRow } from './tree-maze';

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const target = readInt(values, 'target');
  const result: Frame[] = [];
  const path: Tree[] = [];
  const over = new Set<Tree>();
  const found: string[] = [];

  const push = (note: string, line: string, hit = false) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: `Tìm đường có tổng ${target}`,
            mark: (node) => (path.includes(node) ? (hit ? 'done' : node === path.at(-1) ? 'now' : 'held') : over.has(node) ? 'out' : undefined),
            edge: (child) => (path.includes(child) ? (hit ? 'done' : 'held') : undefined),
          }),
          pathRow(path, levels(root), hit ? 'done' : 'held'),
        ],
      },
      note,
      line,
      vars: { 'Tổng của path': path.reduce((sum, { val }) => sum + val, 0), 'Kết quả': found.join(' ') || 'chưa có' },
    });

  const visit = (node: Tree | null, before: number) => {
    if (!node) return;
    path.push(node);
    const rest = before - node.val;
    const hit = isLeaf(node) && rest === 0;
    push(`Chọn ${node.val}. Còn thiếu ${rest}${isLeaf(node) && !hit ? ', mà đây đã là lá nên đường này không được' : ''}.`, 'choose');
    if (hit) {
      found.push(`[${path.map(({ val }) => val).join(', ')}]`);
      push('Lá và vừa hết: chép path ra kết quả. Phải chép, vì path sắp bị sửa tiếp.', 'copy', true);
    }
    visit(node.left, rest);
    visit(node.right, rest);
    path.pop();
    over.add(node);
    push(`Xong nút ${node.val}: gỡ nó khỏi path, trả lại đúng như lúc mới tới.`, 'undo');
  };
  visit(root, target);
  push(found.length ? `Có ${found.length} đường. path lại rỗng như lúc đầu.` : 'Không có đường nào.', 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'tree-maze', region: 'all-paths' },
  inputs: [
    { id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút' },
    { id: 'target', label: 'target', hint: 'Tổng cần tìm' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { tree: '5, 4, 8, 11, 7, 3', target: '16' } },
    { label: 'Ca đặc biệt: không có đường', values: { tree: '1, 2, 3', target: '9' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
