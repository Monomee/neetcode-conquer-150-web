import { heapTree, siftDown, siftUp } from './core/heap';
import type { Item } from './core/heap';
import { treeRow } from './core/tree';
import type { ActionsViz, Frame, Mark } from './core/types';

const ROOM = 7;
const MAX_OPS = 14;
const smaller = (a: number, b: number) => a < b;
const sizeAfter = (ops: string[]) => ops.reduce((size, op) => size + (op === 'pop' ? -1 : 1), 0);

function frames(ops: string[]): Frame[] {
  const items: Item[] = [];
  const result: Frame[] = [];
  let made = 0;

  const push = (note: string, line?: string, marks: Record<string, Mark> = {}, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          treeRow(heapTree(items), { id: 'tree', label: 'Heap, nhìn như cây', mark: (node) => marks[node.key], columns: ROOM, rows: 3 }),
          {
            kind: 'array',
            id: 'items',
            label: 'items',
            cells: Array.from({ length: ROOM }, (_, i) => {
              const item = items[i];
              return item ? { key: `cell-${item.key}`, text: String(item.val), mark: marks[item.key] } : null;
            }),
          },
        ],
      },
      note,
      line,
      vars: { Count: items.length, ...vars },
    });

  push('Heap rỗng. Bấm các nút để thêm và lấy ra.');
  for (const op of ops) {
    if (op === 'pop') {
      const top = items[0]!;
      const vars = { 'Vừa lấy ra': top.val };
      push(`Số nhỏ nhất luôn ở gốc: lấy ${top.val} ra. Giờ gốc bị trống.`, 'top', { [top.key]: 'done' }, vars);
      const last = items.pop()!;
      if (items.length === 0) {
        push('Heap chỉ có một phần tử nên giờ rỗng.', 'last', {}, vars);
        continue;
      }
      items[0] = last;
      push(`Đưa phần tử cuối là ${last.val} lên gốc. Cây vẫn kín, nhưng ${last.val} có thể quá lớn so với chỗ này.`, 'last', { [last.key]: 'now' }, vars);
      siftDown(items, 0, items.length, smaller, (i, child, moved) => {
        const other = items[moved ? i : child]!;
        push(
          moved
            ? `Con nhỏ hơn của ${last.val} là ${other.val}. ${other.val} < ${last.val} nên đổi chỗ, ${last.val} chìm xuống ô ${child}.`
            : `Con nhỏ hơn là ${other.val}, không nhỏ hơn ${last.val}. Dừng ở đây.`,
          moved ? 'down' : 'stop',
          { [last.key]: 'now', [other.key]: 'held' },
          vars,
        );
      });
    } else {
      const item: Item = { key: `n${made++}`, val: Number(op.split('-')[1]) };
      items.push(item);
      const parent = items[(items.length - 2) >> 1];
      push(
        items.length === 1
          ? `Thêm ${item.val} vào heap rỗng: nó là gốc.`
          : `Thêm ${item.val} vào cuối mảng để cây vẫn kín. Cha nó là ${parent!.val}${parent!.val <= item.val ? ', không lớn hơn nên để yên' : ', lớn hơn nên phải đổi chỗ'}.`,
        'add',
        { [item.key]: 'now', ...(items.length > 1 && { [parent!.key]: 'held' as const }) },
      );
      siftUp(items, items.length - 1, smaller, (to, from) => {
        const other = items[from]!;
        push(
          `${item.val} < ${other.val}: đổi chỗ, ${item.val} nổi lên ô ${to}${to === 0 ? ' và thành gốc' : ''}.`,
          'up',
          { [item.key]: 'now', [other.key]: 'held' },
        );
      });
    }
  }
  return result;
}

export default {
  kind: 'actions',
  sample: { file: 'heap-push-pop', region: 'min-heap' },
  actions: [
    { id: 'push-5', label: 'Thêm 5' },
    { id: 'push-2', label: 'Thêm 2' },
    { id: 'push-8', label: 'Thêm 8' },
    { id: 'push-1', label: 'Thêm 1' },
    { id: 'pop', label: 'Lấy ra' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', ops: ['push-5', 'push-8', 'push-2', 'push-8', 'push-5', 'push-1', 'pop'] },
    { label: 'Ca đặc biệt: một phần tử', ops: ['push-5', 'pop'] },
  ],
  blocked(ops, id) {
    const size = sizeAfter(ops);
    if (ops.length >= MAX_OPS) return `Đã đủ ${MAX_OPS} thao tác. Bấm về đầu để làm lại.`;
    if (id === 'pop' && size === 0) return 'Heap rỗng, không có gì để lấy. Trong C#, items[0] sẽ ném lỗi.';
    if (id !== 'pop' && size === ROOM) return `Hình chỉ chứa ${ROOM} phần tử. Lấy ra bớt đã.`;
    return undefined;
  },
  frames,
} satisfies ActionsViz as ActionsViz;
