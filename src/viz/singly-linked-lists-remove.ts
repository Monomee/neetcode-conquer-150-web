import { readInt, readInts } from './core/input';
import type { Frame, GraphNode, StepsViz, Values } from './core/types';

type Item = { key: string; text: string; val: number; next: Item | null };

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', 6);
  const val = readInt(values, 'val');
  const dummy: Item = { key: 'dummy', text: '0', val: NaN, next: null };
  const line = [dummy, ...nums.map((num, i): Item => ({ key: `node${i}`, text: String(num), val: num, next: null }))];
  line.forEach((item, i) => (item.next = line[i + 1] ?? null));
  const dropped = new Set<Item>();
  const result: Frame[] = [];
  let cur = dummy;

  const push = (note: string, at: string, edge?: Item, finished = false) => {
    const nodes = line.map(
      (item, i): GraphNode => ({
        key: item.key,
        text: item.text,
        x: i,
        y: dropped.has(item) ? 1.3 : 0.3,
        mark: dropped.has(item)
          ? 'out'
          : item === dummy
            ? 'held'
            : finished
              ? 'done'
              : item === cur.next
                ? 'now'
                : undefined,
        note: finished
          ? item === dummy
            ? 'dummy'
            : undefined
          : item === cur
            ? cur === dummy
              ? 'dummy, cur'
              : 'cur'
            : item === dummy
              ? 'dummy'
              : undefined,
      }),
    );
    nodes.push({ key: 'null', text: 'null', x: line.length, y: 0.3, plain: true });
    result.push({
      view: {
        rows: [
          {
            kind: 'graph',
            id: 'list',
            label: `Xóa mọi nút có giá trị ${val}`,
            columns: nums.length + 2,
            rows: 1.9,
            nodes,
            edges: line.map((item) => ({
              key: `${item.key}/next`,
              from: item.key,
              to: item.next?.key ?? 'null',
              mark: item === edge ? 'now' : dropped.has(item) ? 'out' : undefined,
            })),
          },
        ],
      },
      note,
      line: at,
      vars: { 'Đã xóa': dropped.size },
    });
  };

  push('cur đứng ở dummy. Mỗi lượt xét nút ngay sau cur, vì muốn gỡ một nút thì phải sửa nút đứng trước nó.', 'init');
  while (cur.next) {
    const next = cur.next;
    if (next.val === val) {
      cur.next = next.next;
      dropped.add(next);
      push(
        `Nút sau cur có giá trị ${val}: cho cur trỏ vượt qua nó. Không còn ai trỏ tới nó nữa. cur đứng yên để xét nút kế.`,
        'remove',
        cur,
      );
    } else {
      cur = next;
      push(`Nút ${next.text} được giữ lại, cur bước tới đó.`, 'move');
    }
  }
  push(
    dummy.next ? 'cur.next là null: hết danh sách. Đi theo mũi tên từ dummy là kết quả.' : 'Không còn nút nào: dummy.next là null, tức danh sách rỗng.',
    'done',
    undefined,
    true,
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'singly-linked-lists', region: 'remove' },
  inputs: [
    { id: 'nums', label: 'Danh sách', hint: 'Tối đa 6 số' },
    { id: 'val', label: 'Giá trị cần xóa', hint: 'Một số nguyên' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '4, 6, 6, 2, 6', val: '6' } },
    { label: 'Ca đặc biệt: xóa sạch', values: { nums: '7, 7, 7', val: '7' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
