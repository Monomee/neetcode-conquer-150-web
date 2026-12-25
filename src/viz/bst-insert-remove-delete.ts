import { readInt } from './core/input';
import { inorder, levels, readBst, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  let root = readBst(values, 'nums');
  const x = readInt(values, 'x');
  const size = { columns: inorder(root).length, rows: levels(root) };
  const result: Frame[] = [];
  const marks = new Map<Tree, Mark>();

  const push = (note: string, line: string) =>
    result.push({
      view: { rows: [treeRow(root, { ...size, id: 'tree', label: `Xóa ${x}`, mark: (node) => marks.get(node) })] },
      note,
      line,
    });

  // Đi tới từng nút theo đúng lời gọi đệ quy, trả về gốc mới của cây con.
  const remove = (node: Tree | null, val: number, again: boolean, link: (tree: Tree | null) => void): void => {
    if (!node) {
      push(`Tới chỗ trống: cây không có ${val} nên không đổi gì.`, 'empty');
      return;
    }
    if (val !== node.val) {
      const goLeft = val < node.val;
      marks.set(node, 'held');
      push(`${val} ${goLeft ? 'nhỏ' : 'lớn'} hơn ${node.val}, đi sang bên ${goLeft ? 'trái' : 'phải'}.`, goLeft ? 'left' : 'right');
      if (goLeft) remove(node.left, val, again, (tree) => (node.left = tree));
      else remove(node.right, val, again, (tree) => (node.right = tree));
      return;
    }
    if (!node.left || !node.right) {
      const child = node.left ?? node.right;
      const line = node.left ? 'no-right' : 'no-left';
      marks.set(node, 'out');
      push(
        child
          ? `Nút ${val}${again ? ' bên dưới' : ''} chỉ có một con. Nhấc con đó lên thế chỗ.`
          : `Nút ${val}${again ? ' bên dưới' : ''} là lá. Gỡ ra là xong.`,
        line,
      );
      link(child);
      return;
    }
    marks.set(node, 'wrong');
    push(`Nút ${val} có hai con. Không gỡ thẳng được: phải tìm một số khác ngồi vào chỗ này mà thứ tự vẫn đúng.`, 'next');
    let next = node.right;
    marks.set(next, 'now');
    while (next.left) {
      push(`Sang phải một bước, rồi đi trái mãi. ${next.val} còn con trái nên chưa phải nhỏ nhất.`, 'next');
      marks.delete(next);
      next = next.left;
      marks.set(next, 'now');
    }
    push(`${next.val} là số nhỏ nhất bên phải. Nó lớn hơn mọi số bên trái, và nhỏ hơn mọi số còn lại bên phải.`, 'next');
    // Khóa của nút dưới chuyển lên trên để trên hình thấy chính số đó bay lên.
    node.val = next.val;
    node.key = next.key;
    next.key = `${next.key}-old`;
    marks.set(node, 'done');
    marks.set(next, 'out');
    push(`Chép ${next.val} lên thế chỗ ${val}. Bây giờ có hai số ${next.val}, còn phải xóa số bên dưới.`, 'copy');
    const start = node.right;
    marks.delete(next);
    push(`Xóa ${next.val} trong nhánh phải. Nó không có con trái, nên lần này chắc chắn là trường hợp dễ.`, 'again');
    remove(start, next.val, true, (tree) => (node.right = tree));
  };

  remove(root, x, false, (tree) => (root = tree));
  marks.clear();
  push(root ? 'Xong. Đọc từ trái sang phải vẫn là dãy tăng dần.' : 'Cây bây giờ rỗng.', 'done');
  return result;
}

const NUMS = '8, 4, 12, 2, 6, 10, 14, 11';

export default {
  kind: 'steps',
  sample: { file: 'bst-insert-remove', region: 'remove' },
  inputs: [
    { id: 'nums', label: 'Các số đã chèn, theo thứ tự', hint: 'Tối đa 8 số khác nhau' },
    { id: 'x', label: 'Số cần xóa', hint: 'Một số trong cây' },
  ],
  presets: [
    { label: 'Hai con: xóa 8', values: { nums: NUMS, x: '8' } },
    { label: 'Một con: xóa 10', values: { nums: NUMS, x: '10' } },
    { label: 'Lá: xóa 2', values: { nums: NUMS, x: '2' } },
    { label: 'Ca đặc biệt: không có', values: { nums: NUMS, x: '7' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
