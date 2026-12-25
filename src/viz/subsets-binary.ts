import { branchRow } from './core/branch';
import type { Branch } from './core/branch';
import { InputError, readInt } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  if (n < 1 || n > 3) throw new InputError('n', 'n từ 1 đến 3, lớn hơn thì cây quá rộng.');
  const result: Frame[] = [];
  const seen = new Set<string>();
  const path: Branch[] = [];
  const leaves: { key: string; text: string }[] = [];
  let made = 0;
  const plan = (depth: number, text: string): Branch => ({
    key: `node${made++}`,
    text,
    children: depth === n ? [] : [plan(depth + 1, '0'), plan(depth + 1, '1')],
  });
  const root = plan(0, '');
  const text = () => path.slice(1).map((node) => node.text).join('');

  const push = (note: string, line: string) =>
    result.push({
      view: {
        rows: [
          branchRow([root], {
            id: 'tree',
            label: 'Cây quyết định',
            show: (node) => seen.has(node.key),
            mark: (node) =>
              node === path.at(-1) ? 'now' : path.includes(node) ? 'held' : leaves.some(({ key }) => key === `leaf-${node.key}`) ? 'done' : undefined,
            edge: (child) => (path.includes(child) ? 'held' : undefined),
          }),
          {
            kind: 'array',
            id: 'result',
            label: 'result',
            indexes: Array(2 ** n).fill(''),
            cells: Array.from({ length: 2 ** n }, (_, i) => {
              const leaf = leaves[i];
              return leaf ? { ...leaf, mark: 'done', from: leaf.key.replace('leaf-', '') } : null;
            }),
          },
        ],
      },
      note,
      line,
      vars: { path: text() || 'rỗng' },
    });

  const visit = (node: Branch) => {
    path.push(node);
    seen.add(node.key);
    if (node !== root) push(`Thêm ${node.text} vào path: "${text()}".`, node.text === '0' ? 'zero' : 'one');
    if (!node.children.length) {
      leaves.push({ key: `leaf-${node.key}`, text: text() });
      push(`Đủ ${n} ký tự. Ghi "${text()}" vào kết quả.`, 'leaf');
    }
    for (const child of node.children) visit(child);
    path.pop();
    // Bản C# trả lại sau từng nhánh. Chỉ vẽ lúc bỏ số 0, là lúc sắp sang nhánh 1.
    if (node.text === '0') push('Trả lại: bỏ số 0 cuối, path về như trước khi chọn. Giờ thử số 1.', 'undo');
  };
  visit(root);
  push(`Xong: ${leaves.length} chuỗi, đúng bằng 2^${n}.`, 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'subsets', region: 'binary-strings' },
  inputs: [{ id: 'n', label: 'n', hint: 'Từ 1 đến 3' }],
  presets: [
    { label: 'Dữ liệu mẫu: n = 3', values: { n: '3' } },
    { label: 'Ca đặc biệt: n = 1', values: { n: '1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
