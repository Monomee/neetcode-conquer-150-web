import { branchRow } from './core/branch';
import type { Branch } from './core/branch';
import { readWord, readWords } from './core/input';
import type { Frame, Mark, StepsViz, Values } from './core/types';

type Trie = { key: string; text: string; children: Trie[]; isWord: boolean };
const DOT = '●';
const LONGEST = 5;

export const emptyTrie = (): Trie => ({ key: 'root', text: '', children: [], isWord: false });

/** Đi theo từng ký tự. Thiếu nút thì tạo nếu `grow`, không thì dừng. Trả về các nút đã qua, kể cả gốc. */
export function walk(root: Trie, letters: string[], grow = false): Trie[] {
  const path = [root];
  for (const text of letters) {
    const node = path.at(-1)!;
    let next = node.children.find((child) => child.text === text);
    if (!next) {
      if (!grow) break;
      next = { key: `${node.key}${text}`, text, children: [], isWord: false };
      node.children.push(next);
      node.children.sort((a, b) => a.text.localeCompare(b.text, 'vi'));
    }
    path.push(next);
  }
  return path;
}

export const wordsUnder = (node: Trie, prefix: string): string[] => [
  ...(node.isWord ? [prefix] : []),
  ...node.children.flatMap((child) => wordsUnder(child, prefix + child.text)),
];

const wordKeys = (node: Trie): string[] => [...(node.isWord ? [node.key] : []), ...node.children.flatMap(wordKeys)];

export function trieRow(root: Trie, size: { rows: number; columns: number }, mark: (node: Branch) => Mark | undefined) {
  const words = new Set(wordKeys(root));
  return branchRow([root], {
    ...size,
    id: 'trie',
    label: 'Chấm cạnh nút: có từ kết thúc ở đây',
    mark,
    badge: (node) => (words.has(node.key) ? DOT : ''),
    edge: (child) => (mark(child) === 'done' || mark(child) === 'held' ? mark(child) : undefined),
  });
}

/** Cây đầy đủ, để biết trước cần chừa bao nhiêu chỗ. */
export function buildTrie(words: string[]) {
  const root = emptyTrie();
  for (const word of words) walk(root, [...word], true).at(-1)!.isWord = true;
  const leaves = (node: Trie): number => (node.children.length ? node.children.reduce((sum, child) => sum + leaves(child), 0) : 1);
  return { root, size: { rows: 1 + Math.max(0, ...words.map((word) => [...word].length)), columns: leaves(root) } };
}

export const readDictionary = (values: Values) => readWords(values, 'words', 5, LONGEST);

function frames(values: Values): Frame[] {
  const words = readDictionary(values);
  const prefix = readWord(values, 'prefix', LONGEST);
  const { size } = buildTrie(words);
  const root = emptyTrie();
  const result: Frame[] = [];

  const push = (note: string, mark: (node: Branch) => Mark | undefined = () => undefined, vars: Frame['vars'] = {}) =>
    // Chép cây tại thời điểm này, vì cây còn mọc tiếp.
    result.push({ view: { rows: [trieRow(structuredClone(root), size, mark)] }, note, vars });

  push('Cây chỉ có gốc, ứng với chuỗi rỗng. Mỗi nút bên dưới thêm một ký tự.');
  for (const word of words) {
    const old = walk(root, [...word]).length - 1;
    const keys = walk(root, [...word], true).map(({ key }) => key);
    walk(root, [...word]).at(-1)!.isWord = true;
    const added = [...word].length - old;
    push(
      `Thêm "${word}": ${old ? `đi chung ${old} nút đã có` : 'chưa có nút nào đi chung'}, ${added ? `tạo ${added} nút mới` : 'không cần tạo nút nào'}. Bật cờ ở nút cuối.`,
      (node) => {
        const at = keys.indexOf(node.key);
        return at <= 0 ? undefined : at <= old ? 'held' : 'now';
      },
    );
  }
  const path = walk(root, prefix);
  const typed = prefix.join('');
  if (path.length <= prefix.length) {
    const keys = path.map(({ key }) => key);
    push(
      `Gõ "${typed}": tới ${path.length > 1 ? `"${prefix.slice(0, path.length - 1).join('')}"` : 'gốc'} thì không có nhánh "${prefix[path.length - 1]}". Không từ nào bắt đầu như vậy.`,
      (node) => (node.key !== 'root' && keys.includes(node.key) ? 'held' : undefined),
      { 'Gợi ý': 'không có' },
    );
    return result;
  }
  const found = wordsUnder(path.at(-1)!, typed);
  const keys = path.map(({ key }) => key);
  const end = keys.at(-1)!;
  push(
    `Gõ "${typed}": đi ${prefix.length} bước. Mọi từ nằm dưới nút này đều bắt đầu bằng "${typed}".`,
    (node) => (node.key === end ? 'now' : node.key.startsWith(end) ? 'done' : node.key !== 'root' && keys.includes(node.key) ? 'held' : undefined),
    { 'Gợi ý': found.join(', ') || 'không có' },
  );
  return result;
}

export default {
  kind: 'steps',
  inputs: [
    { id: 'words', label: 'Các từ', hint: 'Tối đa 5 từ, mỗi từ 5 chữ' },
    { id: 'prefix', label: 'Tiền tố đang gõ', hint: 'Để trống là mọi từ' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { words: 'ban bao bay ba cao', prefix: 'ba' } },
    { label: 'Không có gợi ý', values: { words: 'ban bao cao', prefix: 'bi' } },
    { label: 'Ca đặc biệt: không chung gì', values: { words: 'an be cu', prefix: 'c' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
