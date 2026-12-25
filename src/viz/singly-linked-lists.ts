import { InputError, readInt, readInts } from './core/input';
import type { Frame, GraphNode, Mark, StepsViz, Values } from './core/types';

type Item = { key: string; text: string; next: Item | null };

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 5);
  const k = readInt(values, 'k');
  const x = readInt(values, 'x');
  if (k < 0 || k > nums.length) throw new InputError('k', `k phải từ 0 đến ${nums.length}.`);

  const dummy: Item = { key: 'dummy', text: '0', next: null };
  const items = nums.map((num, i): Item => ({ key: `node${i}`, text: String(num), next: null }));
  const line = [dummy, ...items];
  line.forEach((item, i) => (item.next = line[i + 1] ?? null));
  const fresh: Item = { key: 'fresh', text: String(x), next: null };
  const result: Frame[] = [];
  let prev = dummy;
  let made = false;
  let linked = false;

  const push = (note: string, at: string, edge?: string, finished = false) => {
    const order = finished ? line.toSpliced(k + 1, 0, fresh) : line;
    const mark = (item: Item): Mark | undefined =>
      item === fresh ? (finished ? 'done' : 'now') : item === dummy ? 'held' : undefined;
    const nodes: GraphNode[] = order.map((item, i) => ({
      key: item.key,
      text: item.text,
      x: i,
      y: 0.3,
      mark: mark(item),
      note: item === dummy && prev === dummy && !finished ? 'dummy, prev' : item === dummy ? 'dummy' : item === prev && !finished ? 'prev' : undefined,
    }));
    if (made && !finished) nodes.push({ key: 'fresh', text: fresh.text, x: k + 0.5, y: 1.3, mark: 'now' });
    nodes.push({ key: 'null', text: 'null', x: order.length, y: 0.3, plain: true });
    const linkedItems = [...line, ...(linked ? [fresh] : [])];
    result.push({
      view: {
        rows: [
          {
            kind: 'graph',
            id: 'list',
            label: `Chèn ${x} vào vị trí ${k}`,
            columns: nums.length + 3,
            rows: 1.9,
            nodes,
            edges: linkedItems.map(({ key, next }) => ({
              key: `${key}/next`,
              from: key,
              to: next?.key ?? 'null',
              mark: key === edge ? 'now' : undefined,
            })),
          },
        ],
      },
      note,
      line: at,
    });
  };

  push('Đặt một nút giả tên dummy trước đầu danh sách. Nhờ nó, nút đầu tiên cũng có nút đứng trước.', 'init');
  for (let i = 0; i < k; i++) {
    prev = prev.next!;
    push(`Đi ${i + 1} bước, prev tới nút ${prev.text}. Cần dừng ở nút ngay trước chỗ chèn.`, 'walk');
  }
  made = true;
  push(`Tạo nút ${x}. Chưa ai trỏ tới nó và nó cũng chưa trỏ tới ai.`, 'create');
  fresh.next = prev.next;
  linked = true;
  push(`Nối đuôi trước: nút ${x} trỏ tới ${prev.next ? `nút ${prev.next.text}` : 'null'}. Danh sách cũ chưa hề bị đụng tới.`, 'link', 'fresh');
  prev.next = fresh;
  push(`Rồi mới đổi mũi tên của prev sang nút ${x}. Chỉ hai mũi tên thay đổi.`, 'attach', prev.key);
  push('Xếp lại cho dễ nhìn. Trả về dummy.next, là nút đầu thật sự của danh sách.', 'done', undefined, true);
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'singly-linked-lists', region: 'insert' },
  inputs: [
    { id: 'nums', label: 'Danh sách', hint: 'Tối đa 5 số' },
    { id: 'k', label: 'Vị trí k', hint: 'Đếm từ 0' },
    { id: 'x', label: 'Số cần chèn', hint: 'Từ -99 đến 99' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '3, 8, 5', k: '2', x: '7' } },
    { label: 'Ca đặc biệt: chèn vào đầu', values: { nums: '3, 8, 5', k: '0', x: '7' } },
    { label: 'Danh sách rỗng', values: { nums: '', k: '0', x: '7' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
