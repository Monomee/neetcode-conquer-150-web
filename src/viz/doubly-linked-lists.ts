import type { ActionsViz, Frame, GraphNode, Mark } from './core/types';

const MAX = 4; // nhiều nút hơn thì mũi tên quá ngắn trên điện thoại
const MAX_OPS = 12;
type Item = { key: string; text: string; prev?: Item; next?: Item };

const sizeAfter = (ops: string[]) => ops.reduce((size, op) => size + (op === 'middle' ? -1 : 1), 0);

function frames(ops: string[]): Frame[] {
  const head: Item = { key: 'head', text: 'đầu' };
  const tail: Item = { key: 'tail', text: 'cuối' };
  head.next = tail;
  tail.prev = head;
  const result: Frame[] = [];
  let made = 0;

  /** `loose` là nút đang nằm ngoài hàng, `slot` là chỗ nó đứng bên dưới. */
  const push = (note: string, line?: string, loose?: Item, slot = 0, edge?: string, leaving = false) => {
    const row: Item[] = [];
    for (let cur: Item | undefined = head; cur; cur = cur.next) if (cur !== loose) row.push(cur);
    const x = (i: number) => (row.length === 2 && i === 1 ? 2 : i);
    const nodes = row.map((item, i): GraphNode => ({
      key: item.key,
      text: item.text,
      x: loose && i >= slot ? x(i) + 1 : x(i),
      y: 0,
      mark: item === head || item === tail ? 'held' : undefined,
    }));
    if (loose) nodes.push({ key: loose.key, text: loose.text, x: slot, y: leaving ? 1.15 : 0.95, mark: leaving ? 'out' : 'now' });
    const keys = new Set(nodes.map(({ key }) => key));
    const edges = [...row, ...(loose ? [loose] : [])].flatMap((item) =>
      (['next', 'prev'] as const).flatMap((side) => {
        const to = item[side];
        const key = `${item.key}/${side}`;
        const mark: Mark | undefined = key === edge ? 'now' : leaving && item === loose ? 'out' : undefined;
        return to && keys.has(to.key) ? [{ key, from: item.key, to: to.key, shift: -5, mark }] : [];
      }),
    );
    result.push({
      view: { rows: [{ kind: 'graph', id: 'list', label: 'Mũi tên trên là next, dưới là prev', columns: MAX + 2, rows: 1.9, nodes, edges }] },
      note,
      line,
    });
  };

  const insertAfter = (at: Item, slot: number) => {
    const node: Item = { key: `node${made}`, text: String.fromCharCode(65 + made) };
    made++;
    const after = at.next!;
    const [left, right] = [at.text, after.text];
    push(`Nút mới ${node.text} sẽ đứng giữa "${left}" và "${right}". Có bốn mũi tên phải đặt.`, undefined, node, slot);
    node.prev = at;
    push(`1. prev của ${node.text} trỏ về "${left}". Mũi tên của nút mới, chưa đụng tới danh sách.`, 'own-prev', node, slot, `${node.key}/prev`);
    node.next = after;
    push(`2. next của ${node.text} trỏ tới "${right}". Giờ ${node.text} đã biết cả hai hàng xóm.`, 'own-next', node, slot, `${node.key}/next`);
    after.prev = node;
    push(`3. prev của "${right}" đổi sang ${node.text}. Tìm "${right}" qua at.next, vì mũi tên đó vẫn còn nguyên.`, 'back', node, slot, `${after.key}/prev`);
    at.next = node;
    push(`4. next của "${left}" đổi sang ${node.text}, làm sau cùng. Đọc xuôi hay đọc ngược đều gặp ${node.text}.`, 'front', undefined, 0, `${at.key}/next`);
  };

  const remove = (node: Item, slot: number) => {
    const [prev, next] = [node.prev!, node.next!];
    prev.next = next;
    push(`Gỡ ${node.text}: next của "${prev.text}" vượt qua nó, trỏ tới "${next.text}".`, 'skip-next', node, slot, `${prev.key}/next`, true);
    next.prev = prev;
    push(`prev của "${next.text}" cũng vượt qua, trỏ về "${prev.text}". Không còn ai trỏ tới ${node.text}.`, 'skip-prev', node, slot, `${next.key}/prev`, true);
    push(`Xong. Cầm sẵn nút ${node.text} nên không phải dò từ đầu: chỉ hai mũi tên thay đổi, O(1).`);
  };

  push('Hai nút canh "đầu" và "cuối" luôn có mặt, không chứa dữ liệu. Bấm một thao tác để xem từng mũi tên đổi.');
  for (const op of ops) {
    const size = (() => {
      let count = 0;
      for (let cur = head.next!; cur !== tail; cur = cur.next!) count++;
      return count;
    })();
    if (op === 'first') insertAfter(head, 1);
    else if (op === 'last') insertAfter(tail.prev!, size + 1);
    else {
      const at = Math.floor(size / 2);
      let node = head.next!;
      for (let i = 0; i < at; i++) node = node.next!;
      remove(node, at + 1);
    }
  }
  return result;
}

export default {
  kind: 'actions',
  sample: { file: 'doubly-linked-lists', region: 'links' },
  actions: [
    { id: 'first', label: 'Chèn vào đầu' },
    { id: 'last', label: 'Chèn vào cuối' },
    { id: 'middle', label: 'Xóa nút ở giữa' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu: chèn 3, xóa 1', ops: ['last', 'last', 'last', 'middle'] },
    { label: 'Ca đặc biệt: chèn rồi xóa sạch', ops: ['first', 'middle'] },
  ],
  blocked(ops, id) {
    const size = sizeAfter(ops);
    if (id === 'middle' && size === 0) return 'Danh sách rỗng, chỉ còn hai nút canh. Không có gì để xóa.';
    if (id !== 'middle' && size === MAX) return `Hình chỉ vẽ tới ${MAX} nút. Hãy xóa bớt một nút.`;
    return ops.length >= MAX_OPS ? `Đã đủ ${MAX_OPS} thao tác. Bấm về đầu để làm lại.` : undefined;
  },
  frames,
} satisfies ActionsViz as ActionsViz;
