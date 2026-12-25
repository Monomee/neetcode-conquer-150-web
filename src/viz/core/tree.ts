import { InputError, readInt, readInts } from './input';
import type { GraphEdge, GraphNode, GraphRow, Mark, Values } from './types';

export type Tree = { key: string; val: number; left: Tree | null; right: Tree | null };
const MAX_NODES = 8;
const MAX_LEVELS = 5;

export const isLeaf = (node: Tree) => !node.left && !node.right;
export const inorder = (node: Tree | null): Tree[] =>
  node ? [...inorder(node.left), node, ...inorder(node.right)] : [];
export const levels = (node: Tree | null): number => (node ? 1 + Math.max(levels(node.left), levels(node.right)) : 0);

/** Đọc cây ở dạng mảng của đề, ví dụ "1, 2, 3, null, 4". Khóa của nút là vị trí trong mảng. */
export function readTree(values: Values, field: string): Tree | null {
  const parts = (values[field] ?? '').replace(/[[\]]/g, '').split(/[\s,]+/).filter(Boolean);
  const make = (at: number): Tree | null => {
    const part = parts[at];
    if (part === undefined || part === 'null') return null;
    if (!/^[+-]?\d+$/.test(part)) throw new InputError(field, `"${part}" không phải số nguyên hay null. Ví dụ đúng: 1, 2, 3, null, 4.`);
    return { key: `node${at}`, val: readInt({ [field]: part }, field), left: null, right: null };
  };
  const root = make(0);
  if (!root) {
    if (parts.length > 1) throw new InputError(field, 'Gốc là null thì không thể có nút nào phía sau.');
    return null;
  }
  const queue = [root];
  let at = 1;
  while (at < parts.length) {
    const node = queue.shift();
    if (!node) throw new InputError(field, `Phần từ vị trí ${at} trở đi không có nút cha nào để gắn vào.`);
    node.left = make(at++);
    node.right = make(at++);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  if (inorder(root).length > MAX_NODES) throw new InputError(field, `Cây có tối đa ${MAX_NODES} nút để hình đọc được.`);
  if (levels(root) > MAX_LEVELS) throw new InputError(field, `Cây có tối đa ${MAX_LEVELS} tầng để hình đọc được.`);
  return root;
}

type Look = {
  id: string;
  label: string;
  mark?: (node: Tree) => Mark | undefined;
  badge?: (node: Tree) => string | undefined; // chữ nhỏ cạnh nút, như giá trị trả về
  edge?: (child: Tree) => Mark | undefined;
  columns?: number;
  rows?: number;
};

/** Xếp cây theo thứ tự trái, gốc, phải: mỗi nút một cột nên không bao giờ đè nhau. */
export function treeRow(root: Tree | null, { id, label, mark, badge, edge, columns, rows }: Look): GraphRow {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const pad = badge ? 0.45 : 0;
  let x = 0;
  const visit = (node: Tree | null, y: number, isLeft: boolean) => {
    if (!node) return;
    visit(node.left, y + 1, true);
    nodes.push({ key: node.key, text: String(node.val), x: x++ + pad, y, mark: mark?.(node), badge: badge?.(node), badgeLeft: isLeft });
    for (const child of [node.left, node.right]) {
      if (child) edges.push({ key: `${node.key}-${child.key}`, from: node.key, to: child.key, mark: edge?.(child) });
    }
    visit(node.right, y + 1, false);
  };
  visit(root, 0, false);
  return {
    kind: 'graph',
    id,
    label,
    columns: Math.max(1, columns ?? nodes.length) + 2 * pad,
    rows: Math.max(1, rows ?? levels(root)),
    nodes,
    edges,
    round: true,
    arrows: false,
  };
}

/** Chèn vào cây tìm kiếm. Số đã có thì không làm gì. */
export function insertBst(root: Tree | null, val: number, key: string): Tree {
  if (!root) return { key, val, left: null, right: null };
  if (val < root.val) root.left = insertBst(root.left, val, key);
  if (val > root.val) root.right = insertBst(root.right, val, key);
  return root;
}

/** Dựng cây tìm kiếm bằng cách chèn lần lượt từng số. */
export function readBst(values: Values, field: string): Tree | null {
  const nums = readInts(values, field, MAX_NODES);
  const twice = nums.find((x, i) => nums.indexOf(x) !== i);
  if (twice !== undefined) throw new InputError(field, `Số ${twice} có hai lần. Cây ở đây không chứa số trùng.`);
  let root: Tree | null = null;
  for (const x of nums) root = insertBst(root, x, `node${x}`);
  if (levels(root) > MAX_LEVELS) throw new InputError(field, `Thứ tự chèn này làm cây sâu quá ${MAX_LEVELS} tầng. Hãy đảo vài số.`);
  return root;
}
