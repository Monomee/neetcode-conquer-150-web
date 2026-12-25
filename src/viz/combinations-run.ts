import { branchRow } from './core/branch';
import type { Branch } from './core/branch';
import { InputError, readInt } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  if (n < 1 || n > 4) throw new InputError('n', 'n từ 1 đến 4 để cây vừa hình.');
  const k = readInt(values, 'k');
  if (k < 1 || k > n) throw new InputError('k', `k từ 1 đến ${n}.`);
  const plan = (last: number, size: number, key: string): Branch => ({
    key,
    text: size ? String(last) : '',
    children:
      size === k
        ? []
        : Array.from({ length: Math.max(0, n - (k - size) + 1 - last) }, (_, i) => plan(last + 1 + i, size + 1, `${key}-${last + 1 + i}`)),
  });
  const root = plan(0, 0, 'pick');
  const result: Frame[] = [];
  const seen = new Set([root.key]);
  const path: Branch[] = [root];
  const found: string[] = [];
  const full = new Set<string>();
  const picked = () => path.slice(1).map(({ text }) => text);

  const push = (note: string, line: string) =>
    result.push({
      view: {
        rows: [
          branchRow([root], {
            id: 'tree',
            label: 'Cây tổ hợp',
            show: (node) => seen.has(node.key),
            mark: (node) => (full.has(node.key) ? 'done' : node === path.at(-1) ? 'now' : path.includes(node) ? 'held' : undefined),
            edge: (child) => (path.includes(child) ? 'held' : undefined),
          }),
          {
            kind: 'array',
            id: 'path',
            label: 'path',
            cells: Array.from({ length: k }, (_, i) => {
              const text = picked()[i];
              return text ? { key: `path-${path[i + 1]!.key}`, text, mark: 'held' } : null;
            }),
          },
        ],
      },
      note,
      line,
      vars: { 'Kết quả': found.join(' ') || 'chưa có' },
    });

  const visit = (node: Branch) => {
    if (path.length - 1 === k) {
      full.add(node.key);
      found.push(picked().join(''));
      push(`Đủ ${k} số: chép [${picked().join(', ')}] ra kết quả.`, 'copy');
      return;
    }
    const need = k - (path.length - 1);
    const limit = n - need + 1;
    const start = Number(node.text || 0) + 1;
    push(`Còn thiếu ${need} số. Chỉ thử i từ ${start} tới ${limit}, vì lớn hơn thì phía sau không đủ số.`, 'cut');
    for (const child of node.children) {
      seen.add(child.key);
      path.push(child);
      push(`Chọn ${child.text}.${path.length - 1 < k ? ` Tầng sau chỉ xét số lớn hơn ${child.text}, nên không lặp lại thứ tự khác.` : ''}`, 'choose');
      visit(child);
      path.pop();
    }
    if (node !== root) push(`Hết số để thử sau ${node.text}. Lùi lên một tầng.`, 'undo');
  };
  visit(root);
  push(`Xong: ${found.length} cách chọn.`, 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'combinations', region: 'combine' },
  inputs: [
    { id: 'n', label: 'n', hint: 'Từ 1 đến 4' },
    { id: 'k', label: 'k', hint: 'Không quá n' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { n: '4', k: '2' } },
    { label: 'Ca đặc biệt: k = n', values: { n: '3', k: '3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
