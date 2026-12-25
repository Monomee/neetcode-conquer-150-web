import { InputError, readInt } from './core/input';
import { inorder, isLeaf, levels, readTree, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { DirectViz, Frame, Values } from './core/types';

function depthOf(root: Tree | null, key: string, depth = 0): number {
  if (!root) return -1;
  if (root.key === key) return depth;
  return Math.max(depthOf(root.left, key, depth + 1), depthOf(root.right, key, depth + 1));
}

function show(values: Values): Frame {
  const root = readTree(values, 'tree');
  if (!root) {
    return { view: { rows: [treeRow(root, { id: 'tree', label: 'Cây rỗng: gốc là null' })] }, note: 'Cây rỗng, gốc là null. Hàm nào nhận cây cũng phải chịu được trường hợp này.' };
  }
  const at = readInt(values, 'at');
  const chosen = inorder(root).find(({ key }) => key === `node${at}`);
  if (!chosen) throw new InputError('at', `Vị trí ${at} trong mảng không có nút nào.`);
  const inside = new Set(inorder(chosen).map(({ key }) => key));
  const depth = depthOf(root, chosen.key);
  const height = levels(chosen) - 1;
  const role =
    chosen === root ? (isLeaf(chosen) ? 'vừa là gốc vừa là lá' : 'là gốc') : isLeaf(chosen) ? 'là lá, không có con nào' : 'là nút trong';
  return {
    view: {
      rows: [
        treeRow(root, {
          id: 'tree',
          label: 'Bấm vào một nút để chọn',
          mark: (node) => (node === chosen ? 'now' : inside.has(node.key) ? 'held' : undefined),
        }),
      ],
    },
    note: `Nút ${chosen.val} ${role}. Đi từ gốc tới nó qua ${depth} cạnh, từ nó xuống lá xa nhất qua ${height} cạnh.`,
    vars: { 'Độ sâu': depth, 'Độ cao': height, 'Số nút trong cây con': inside.size },
  };
}

export default {
  kind: 'direct',
  inputs: [
    { id: 'tree', label: 'Cây ở dạng mảng', hint: 'Tối đa 8 nút, viết null nếu thiếu con' },
    { id: 'at', label: 'Nút đang chọn', hint: 'Vị trí trong mảng, đếm từ 0' },
  ],
  presets: [
    { label: 'Đề mẫu', values: { tree: '1, 2, 3, null, 4', at: '1' } },
    { label: 'Đầy', values: { tree: '1, 2, 3, 4, 5, 6, 7', at: '0' } },
    { label: 'Ca đặc biệt: lệch hẳn', values: { tree: '1, null, 2, null, 3, null, 4', at: '0' } },
  ],
  pick: (values, key) => ({ ...values, at: key.replace('node', '') }),
  show,
} satisfies DirectViz as DirectViz;
