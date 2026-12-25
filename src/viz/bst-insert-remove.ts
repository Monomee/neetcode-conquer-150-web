import { InputError, readInt } from './core/input';
import { inorder, insertBst, levels, readBst, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const root = readBst(values, 'nums');
  const x = readInt(values, 'x');
  const after = insertBst(readBst(values, 'nums'), x, 'new');
  if (levels(after) > 5) throw new InputError('x', `Chèn ${x} làm cây sâu quá 5 tầng.`);
  const size = { columns: inorder(after).length, rows: levels(after) };
  const result: Frame[] = [];
  const path: Tree[] = [];
  const out = new Set<Tree>();

  const push = (note: string, line: string, tree: Tree | null = root, done?: string) =>
    result.push({
      view: {
        rows: [
          treeRow(tree, {
            ...size,
            id: 'tree',
            label: `Tìm chỗ cho ${x}`,
            mark: (node) =>
              node.key === done ? 'done' : done === undefined && node === path.at(-1) ? 'now' : path.some(({ key }) => key === node.key) ? 'held' : [...out].some(({ key }) => key === node.key) ? 'out' : undefined,
          }),
        ],
      },
      note,
      line,
      vars: { 'Số lần so sánh': path.length },
    });

  let node = root;
  while (node && node.val !== x) {
    const goLeft: boolean = x < node.val;
    path.push(node);
    inorder(goLeft ? node.right : node.left).forEach((other) => out.add(other));
    push(
      `${x} ${goLeft ? 'nhỏ' : 'lớn'} hơn ${node.val} nên chỉ có thể nằm bên ${goLeft ? 'trái' : 'phải'}. Bỏ cả nhánh bên ${goLeft ? 'phải' : 'trái'}.`,
      goLeft ? 'left' : 'right',
    );
    node = goLeft ? node.left : node.right;
  }
  if (node) {
    path.push(node);
    push(`Gặp ${x}: nó đã có trong cây. Tìm thấy, và không cần chèn nữa.`, 'same', root, node.key);
  } else {
    const parent = path.at(-1);
    push(
      parent
        ? `Tới chỗ trống: cây không có ${x}. Đây cũng chính là chỗ của nó, nên gắn vào làm con ${x < parent.val ? 'trái' : 'phải'} của ${parent.val}.`
        : `Cây rỗng nên ${x} thành gốc.`,
      'empty',
      after,
      'new',
    );
  }
  return result;
}

const NUMS = '8, 4, 12, 2, 6, 10, 14';

export default {
  kind: 'steps',
  sample: { file: 'bst-insert-remove', region: 'insert' },
  inputs: [
    { id: 'nums', label: 'Các số đã chèn, theo thứ tự', hint: 'Tối đa 8 số khác nhau' },
    { id: 'x', label: 'Số cần tìm hoặc chèn', hint: 'Có sẵn thì là tìm, chưa có thì chèn' },
  ],
  presets: [
    { label: 'Chèn 9', values: { nums: NUMS, x: '9' } },
    { label: 'Tìm 6', values: { nums: NUMS, x: '6' } },
    { label: 'Ca đặc biệt: cây rỗng', values: { nums: '', x: '5' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
