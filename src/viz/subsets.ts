import { branchRow } from './core/branch';
import type { Branch } from './core/branch';
import { InputError, readWords } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const items = readWords(values, 'items', 3, 1);
  if (items.length === 0) throw new InputError('items', 'Nhập ít nhất một món.');
  const result: Frame[] = [];
  const seen = new Set<string>();
  const path: Branch[] = [];
  const leaves: { key: string; text: string; again: boolean }[] = [];
  let made = 0;
  const plan = (depth: number, text: string): Branch => ({
    key: `node${made++}`,
    text,
    children: depth === items.length ? [] : [plan(depth + 1, items[depth]!), plan(depth + 1, '–')],
  });
  const root = plan(0, '');

  const push = (note: string) =>
    result.push({
      view: {
        rows: [
          branchRow([root], {
            id: 'tree',
            label: 'Mỗi tầng quyết định một món: lấy hoặc –',
            show: (node) => seen.has(node.key),
            mark: (node) => {
              const leaf = leaves.find(({ key }) => key === `leaf-${node.key}`);
              return node === path.at(-1) ? 'now' : path.includes(node) ? 'held' : leaf ? (leaf.again ? 'wrong' : 'done') : undefined;
            },
            edge: (child) => (path.includes(child) ? 'held' : undefined),
          }),
          {
            kind: 'array',
            id: 'leaves',
            label: 'Kết quả ở từng lá',
            indexes: Array(2 ** items.length).fill(''),
            cells: Array.from({ length: 2 ** items.length }, (_, i) => {
              const leaf = leaves[i];
              return leaf ? { key: leaf.key, text: leaf.text, mark: leaf.again ? 'wrong' : 'done', from: leaf.key.replace('leaf-', '') } : null;
            }),
          },
        ],
      },
      note,
      vars: { 'Số lá': leaves.length, 'Lá trùng': leaves.filter(({ again }) => again).length },
    });

  const visit = (node: Branch, depth: number, taken: string) => {
    path.push(node);
    seen.add(node.key);
    if (depth === items.length) {
      const text = taken || '{ }';
      const again = leaves.some((leaf) => leaf.text === text);
      leaves.push({ key: `leaf-${node.key}`, text, again });
      push(`Hết món để quyết định. Lá này là ${taken ? `"${taken}"` : 'không lấy gì cả'}${again ? ', trùng với một lá đã có' : ''}.`);
    } else {
      push(depth === 0 ? `Bắt đầu: chưa quyết định gì. Tầng đầu hỏi về ${items[0]}.` : `${taken ? `Đang có "${taken}"` : 'Chưa lấy gì'}. Tầng kế quyết định ${items[depth]}: lấy trước, không lấy sau.`);
      visit(node.children[0]!, depth + 1, taken + items[depth]);
      visit(node.children[1]!, depth + 1, taken);
    }
    path.pop();
  };
  visit(root, 0, '');
  const again = leaves.filter((leaf) => leaf.again).length;
  push(`${items.length} món, mỗi món 2 lựa chọn: 2^${items.length} = ${leaves.length} lá.${again ? ` Có ${again} lá trùng vì hai món giống nhau.` : ''}`);
  return result;
}

export default {
  kind: 'steps',
  inputs: [{ id: 'items', label: 'Các món', hint: 'Tối đa 3 chữ cái, cách nhau dấu cách' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { items: 'a b c' } },
    { label: 'Có hai món giống nhau', values: { items: 'a b b' } },
    { label: 'Ca đặc biệt: một món', values: { items: 'a' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
