import { branchRow } from './core/branch';
import type { Branch } from './core/branch';
import { InputError, readWords } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const items = readWords(values, 'items', 3, 1);
  if (items.length === 0 || new Set(items).size < items.length) throw new InputError('items', 'Nhập từ 1 đến 3 chữ cái khác nhau.');
  const plan = (used: number[], key: string): Branch => ({
    key,
    text: used.length ? items[used.at(-1)!]! : '',
    children: items.flatMap((_, i) => (used.includes(i) ? [] : [plan([...used, i], `${key}-${i}`)])),
  });
  const root = plan([], 'put');
  const result: Frame[] = [];
  const seen = new Set<string>();
  const path: Branch[] = [];
  const full = new Set<string>();
  const found: string[] = [];

  const push = (note: string) => {
    const row = path.slice(1).map(({ text }) => text);
    result.push({
      view: {
        rows: [
          branchRow([root], {
            id: 'tree',
            label: 'Mỗi tầng điền một chỗ',
            show: (node) => seen.has(node.key),
            mark: (node) => (full.has(node.key) ? 'done' : node === path.at(-1) ? 'now' : path.includes(node) ? 'held' : undefined),
            edge: (child) => (path.includes(child) ? 'held' : undefined),
          }),
          {
            kind: 'array',
            id: 'items',
            label: 'Món nào còn dùng được',
            indexes: items.map(() => ''),
            cells: items.map((text, i) => ({ key: `item${i}`, text, mark: row.includes(text) ? 'out' : undefined })),
          },
        ],
      },
      note,
      vars: { 'Đang xếp': row.join('') || 'chưa có', 'Kết quả': found.join(' ') || 'chưa có' },
    });
  };

  const visit = (node: Branch) => {
    path.push(node);
    seen.add(node.key);
    if (node.children.length === 0) {
      found.push(path.slice(1).map(({ text }) => text).join(''));
      full.add(node.key);
      push(`Điền ${node.text}: hết chỗ trống. Được thứ tự ${found.at(-1)}.`);
    } else {
      const free = node.children.map(({ text }) => text);
      push(`${node.text ? `Điền ${node.text}, đánh dấu đã dùng. ` : ''}Chỗ kế tiếp có ${free.length} lựa chọn: ${free.join(', ')}.`);
      node.children.forEach(visit);
    }
    path.pop();
    if (node !== root && node.children.length > 0) push(`Thử hết sau ${node.text}. Lấy ${node.text} ra, nó lại dùng được.`);
  };
  visit(root);
  push(`Xong: ${found.length} thứ tự.`);
  return result;
}

export default {
  kind: 'steps',
  inputs: [{ id: 'items', label: 'Các món', hint: 'Từ 1 đến 3 chữ cái khác nhau' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { items: 'A B C' } },
    { label: 'Ca đặc biệt: hai món', values: { items: 'A B' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
