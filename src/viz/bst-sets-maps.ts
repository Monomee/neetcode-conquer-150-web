import { insertBst, levels, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { DirectViz, Frame, Values } from './core/types';

const MOST = 7;

/** Cây AVL: chèn như thường, rồi xoay ngay chỗ hai bên lệch nhau quá 1 tầng. */
function insertBalanced(root: Tree | null, val: number, key: string): Tree {
  if (!root) return { key, val, left: null, right: null };
  if (val < root.val) root.left = insertBalanced(root.left, val, key);
  else root.right = insertBalanced(root.right, val, key);
  const lean = levels(root.left) - levels(root.right);
  if (lean > 1) {
    const left = root.left!;
    if (levels(left.right) > levels(left.left)) root.left = rotate(left, 'left');
    return rotate(root, 'right');
  }
  if (lean < -1) {
    const right = root.right!;
    if (levels(right.left) > levels(right.right)) root.right = rotate(right, 'right');
    return rotate(root, 'left');
  }
  return root;
}

function rotate(node: Tree, to: 'left' | 'right'): Tree {
  const from = to === 'left' ? 'right' : 'left';
  const up = node[from]!;
  node[from] = up[to];
  up[to] = node;
  return up;
}

function show(values: Values): Frame {
  const nums = values.nums!.split(/[\s,]+/).map(Number);
  const n = Number(values.n);
  let plain: Tree | null = null;
  let balanced: Tree | null = null;
  for (const x of nums.slice(0, n)) {
    plain = insertBst(plain, x, `plain${x}`);
    balanced = insertBalanced(balanced, x, `balanced${x}`);
  }
  const last = nums[n - 1]!;
  const mark = (node: Tree) => (node.val === last ? ('now' as const) : undefined);
  const [a, b] = [levels(plain), levels(balanced)];
  return {
    view: {
      rows: [
        treeRow(plain, { id: 'plain', label: 'Cây tìm kiếm thường', mark, columns: MOST, rows: MOST }),
        treeRow(balanced, { id: 'balanced', label: 'Cây tự cân bằng', mark, columns: MOST, rows: 4 }),
      ],
    },
    note:
      a === b
        ? `Vừa chèn ${last}. Hai cây đang cao bằng nhau.`
        : `Vừa chèn ${last}. Cây thường sâu ${a} tầng, còn cây kia tự xoay lại nên chỉ ${b} tầng.`,
    vars: { 'Cây thường': `${a} tầng`, 'Cây tự cân bằng': `${b} tầng` },
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'Dãy tăng', values: { nums: '1, 2, 3, 4, 5, 6, 7', n: '5' } },
    { label: 'Dãy trộn', values: { nums: '4, 2, 6, 7, 1, 3, 5', n: '7' } },
    { label: 'Ca đặc biệt: hai đầu xen kẽ', values: { nums: '1, 7, 2, 6, 3, 5, 4', n: '7' } },
  ],
  sliders: [{ id: 'n', label: 'Số lần chèn', stops: Array.from({ length: MOST }, (_, i) => i + 1) }],
  show,
} satisfies DirectViz as DirectViz;
