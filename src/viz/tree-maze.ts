import { levels, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { ArrayRow, Frame, Mark, StepsViz, Values } from './core/types';

/** Đường đang giữ. Khóa theo nút để ô bay ra từ cây, và gỡ đúng ô cuối. Dùng chung với hình liệt kê đường. */
export const pathRow = (path: Tree[], room: number, mark: Mark = 'held'): ArrayRow => ({
  kind: 'array',
  id: 'path',
  label: 'path',
  cells: Array.from({ length: Math.max(1, room) }, (_, i) => {
    const node = path[i];
    return node ? { key: `path-${node.key}`, text: String(node.val), mark, from: node.key } : null;
  }),
});

function frames(values: Values): Frame[] {
  const root = readTree(values, 'tree');
  const result: Frame[] = [];
  const path: Tree[] = [];
  const dead = new Set<Tree>();
  let found = false;

  const push = (note: string, line: string, now?: Tree, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          treeRow(root, {
            id: 'tree',
            label: 'Nút 0 là tường',
            mark: (node) =>
              found && path.includes(node) ? 'done' : node === now ? (node.val === 0 ? 'wrong' : 'now') : dead.has(node) ? 'out' : path.includes(node) ? 'held' : undefined,
            edge: (child) => (path.includes(child) ? (found ? 'done' : 'held') : undefined),
          }),
          pathRow(path, levels(root), found ? 'done' : 'held'),
        ],
      },
      note,
      line,
      vars,
    });

  const visit = (node: Tree | null): boolean => {
    if (!node) return false;
    if (node.val === 0) {
      push('Phía này là tường. Quay lại ngay, không thêm gì vào path.', 'wall', node);
      dead.add(node);
      return false;
    }
    path.push(node);
    if (!node.left && !node.right) {
      found = true;
      push(`Chọn ${node.val}. Đây là lá: tới lối ra rồi, giữ nguyên path.`, 'exit', node);
      return true;
    }
    push(`Chọn ${node.val}: thêm vào path rồi đi tiếp xuống dưới.`, 'choose', node);
    if (visit(node.left) || visit(node.right)) return true;
    path.pop();
    dead.add(node);
    push(`Mọi lối dưới ${node.val} đều tắc. Bỏ chọn: gỡ ${node.val} khỏi path rồi lùi lên.`, 'undo');
    return false;
  };
  visit(root);
  push(
    found ? `Đường ra: ${path.map(({ val }) => val).join(' → ')}.` : root ? 'Không có lối ra nào. path rỗng như lúc chưa đi.' : 'Cây rỗng nên không có đường nào.',
    found ? 'exit' : 'wall',
    undefined,
    { 'Trả về': String(found) },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'tree-maze', region: 'maze' },
  inputs: [{ id: 'tree', label: 'Mê cung ở dạng mảng', hint: 'Tối đa 8 nút, số 0 là tường' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { tree: '4, 3, 1, 0, 0, 7, 2, 0' } },
    { label: 'Ca đặc biệt: không có lối ra', values: { tree: '1, 2, 3, 0, 0, 0, 0' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
