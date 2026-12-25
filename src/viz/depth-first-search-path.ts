import { readInt } from './core/input';
import { isLeaf, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const target = readInt(values, 'target');
  const result: Frame[] = [];
  const rests = new Map<Tree, number>();
  const failed = new Set<Tree>();
  const path: Tree[] = [];

  const push = (note: string, line: string, found = false, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: `target = ${target}. Số bên cạnh là phần còn thiếu`,
            mark: (node) =>
              failed.has(node) ? 'out' : found && path.includes(node) ? 'done' : node === path.at(-1) ? 'now' : path.includes(node) ? 'held' : undefined,
            badge: (node) => (rests.has(node) && !failed.has(node) ? String(rests.get(node)) : ''),
            edge: (child) => (path.includes(child) ? (found ? 'done' : 'held') : undefined),
          }),
        ],
      },
      note,
      line,
      vars,
    });

  const visit = (node: Tree | null, need: number): boolean => {
    if (!node) return false;
    const rest = need - node.val;
    path.push(node);
    rests.set(node, rest);
    push(`Tới nút ${node.val}: còn thiếu ${need} - ${node.val < 0 ? `(${node.val})` : node.val} = ${rest}.`, 'take');
    if (isLeaf(node)) {
      if (rest === 0) {
        push(`Nút ${node.val} là lá và vừa hết: tìm thấy đường. Trả về true, các tầng trên khỏi tìm nữa.`, 'leaf', true);
        return true;
      }
      push(`Nút ${node.val} là lá nhưng còn ${rest}, khác 0. Trả về false.`, 'leaf');
    } else if (visit(node.left, rest) || visit(node.right, rest)) return true;
    failed.add(node);
    path.pop();
    if (!isLeaf(node)) push(`Mọi đường qua nút ${node.val} đều không được. Trả về false cho cha.`, 'answer');
    return false;
  };
  const found = visit(root, target);
  push(
    !root
      ? 'Cây rỗng không có đường nào từ gốc tới lá: trả về false.'
      : found
        ? `Có đường: ${path.map(({ val }) => val).join(' + ')} = ${target}.`
        : `Không có đường nào từ gốc tới lá có tổng ${target}.`,
    root ? 'answer' : 'null',
    found,
    { 'Trả về': String(found) },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'depth-first-search', region: 'path-sum' },
  inputs: [
    { id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút' },
    { id: 'target', label: 'target', hint: 'Tổng cần tìm' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { tree: '5, 4, 8, 11, null, 13, 4', target: '26' } },
    { label: 'Ca đặc biệt: dừng giữa đường', values: { tree: '1, 2', target: '1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
