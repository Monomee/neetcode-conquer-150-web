import { InputError, readWord } from './core/input';
import type { Branch } from './core/branch';
import type { Frame, StepsViz, Values } from './core/types';
import { buildTrie, readDictionary, trieRow, walk } from './trie';

function frames(values: Values): Frame[] {
  const words = readDictionary(values);
  const prefix = readWord(values, 'prefix', 5);
  const { root, size } = buildTrie(words);
  const path = walk(root, prefix);
  if (path.length <= prefix.length) throw new InputError('prefix', 'Không từ nào bắt đầu bằng tiền tố này, nên không có nút để xuất phát.');
  const result: Frame[] = [];
  const found: string[] = [];
  const open: Branch[] = path.slice(1, -1);
  const seen = new Set<string>();

  const push = (note: string, line: string, now?: Branch) =>
    result.push({
      view: {
        rows: [
          trieRow(root, size, (node) => (node === now ? 'now' : seen.has(node.key) ? 'done' : open.includes(node) ? 'held' : undefined)),
        ],
      },
      note,
      line,
      vars: { result: found.join(', ') || 'chưa có' },
    });

  const visit = (node: ReturnType<typeof walk>[number], text: string) => {
    if (node.isWord) {
      found.push(text);
      push(`Nút này có cờ kết thúc từ: ghi "${text}".`, 'word', node);
    } else push(`Đang ở "${text}". Chưa phải một từ, xuống tiếp các con.`, 'down', node);
    open.push(node);
    for (const child of node.children) visit(child, text + child.text);
    open.pop();
    seen.add(node.key);
  };
  visit(path.at(-1)!, prefix.join(''));
  push(`Xong: ${found.length} gợi ý.`, 'done');
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'trie', region: 'suggest' },
  inputs: [
    { id: 'words', label: 'Các từ', hint: 'Tối đa 5 từ, mỗi từ 5 chữ' },
    { id: 'prefix', label: 'Tiền tố đã gõ', hint: 'Phải có trong cây' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { words: 'ban bao bay ba cao', prefix: 'ba' } },
    { label: 'Ca đặc biệt: đã là cả từ', values: { words: 'ban bao cao', prefix: 'cao' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
