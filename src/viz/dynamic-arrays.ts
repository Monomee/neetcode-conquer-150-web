import type { ActionsViz, ArrayRow, Frame, Mark } from './core/types';

const MAX_COUNT = 8;
const MAX_OPS = 60;
const START_CAPACITY = 2;

type Item = { id: number; text: string };

const countAfter = (ops: string[]) =>
  ops.reduce((count, op) => count + (op === 'remove' ? -1 : 1), 0);

function frames(ops: string[]): Frame[] {
  const result: Frame[] = [];
  let items: (Item | null)[] = Array(START_CAPACITY).fill(null);
  let version = 0; // mỗi lần cấp mảng mới thì tăng, để ô của hai mảng có khóa khác nhau
  let count = 0;
  let copies = 0;
  let moves = 0;
  let nextId = 0;

  const row = (marks: Record<number, Mark> = {}): ArrayRow => ({
    kind: 'array',
    id: `items${version}`,
    label: `items (${items.length} ô)`,
    cells: items.map(
      (item, i) => item && { key: `item${item.id}@${version}`, text: item.text, mark: marks[i] },
    ),
  });
  const push = (note: string, line?: string, rows = [row()]) =>
    result.push({
      view: { rows },
      note,
      line,
      vars: {
        Count: count,
        Capacity: items.length,
        'Số lần chép': copies,
        'Số lần dời': moves,
      },
    });

  const grow = (call: string, line: string) => {
    push(
      `${call}: Count = Capacity = ${count}, hết chỗ. Không nối dài mảng cũ được, vì ô nhớ ngay sau nó có thể đang có thứ khác dùng.`,
      line,
    );
    const old = items;
    const oldVersion = version;
    const bigger: (Item | null)[] = Array(old.length * 2).fill(null);
    const both = (copied: number): ArrayRow[] => [
      { ...row(copied > 0 ? { [copied - 1]: 'now' } : {}), label: 'items (mảng cũ)' },
      {
        kind: 'array',
        id: `items${oldVersion + 1}`,
        label: `bigger (${bigger.length} ô)`,
        cells: bigger.map(
          (item, i) =>
            item && {
              key: `item${item.id}@${oldVersion + 1}`,
              text: item.text,
              from: `item${item.id}@${oldVersion}`,
              mark: i === copied - 1 ? 'now' : 'held',
            },
        ),
      },
    ];
    push(`Cấp một mảng mới dài gấp đôi: ${bigger.length} ô.`, 'grow-alloc', both(0));
    for (let i = 0; i < count; i++) {
      bigger[i] = old[i]!;
      copies++;
      push(`Chép ${old[i]!.text} sang ô ${i} của mảng mới.`, 'grow-copy', both(i + 1));
    }
    items = bigger;
    version++;
    push('Dùng mảng mới thay cho mảng cũ. Mảng cũ thành rác, GC sẽ dọn sau.', 'grow-swap');
  };

  push('Danh sách đang rỗng, nhưng đã giữ sẵn 2 ô nhớ. Bấm Add để thêm số.');

  for (const op of ops) {
    if (op === 'remove') {
      const gone = items[0]!;
      push(
        count > 1
          ? `RemoveAt(0): bỏ ${gone.text}. Mảng không được có lỗ ở giữa, nên mọi số phía sau phải dời sang trái.`
          : `RemoveAt(0): bỏ ${gone.text}. Phía sau không còn số nào nên không phải dời.`,
        count > 1 ? 'remove-shift' : 'remove-clear',
        [row({ 0: 'out' })],
      );
      items[0] = null;
      for (let i = 0; i < count - 1; i++) {
        items[i] = items[i + 1]!;
        items[i + 1] = null;
        moves++;
        push(`Dời ${items[i]!.text} từ ô ${i + 1} về ô ${i}.`, 'remove-shift', [row({ [i]: 'now' })]);
      }
      count--;
      push(`Count giảm còn ${count}. Capacity giữ nguyên: List không tự trả lại ô thừa.`, 'remove-clear');
      continue;
    }

    const item = { id: nextId++, text: String(nextId * 10) };
    const index = op === 'add' ? count : 0;
    const call = op === 'add' ? `Add(${item.text})` : `Insert(0, ${item.text})`;
    if (count === items.length) grow(call, op === 'add' ? 'add-full' : 'insert-full');
    for (let i = count; i > index; i--) {
      items[i] = items[i - 1]!;
      items[i - 1] = null;
      moves++;
      push(`${call}: dời ${items[i]!.text} từ ô ${i - 1} sang ô ${i} để nhường chỗ.`, 'insert-shift', [
        row({ [i]: 'now' }),
      ]);
    }
    items[index] = item;
    count++;
    push(
      op === 'add'
        ? `${call}: ô ${index} đang trống nên ghi thẳng vào đó, một phép ghi là xong.`
        : `${call}: ô 0 đã trống, ghi ${item.text} vào.`,
      op === 'add' ? 'add-write' : 'insert-write',
      [row({ [index]: 'now' })],
    );
  }
  return result;
}

export default {
  kind: 'actions',
  sample: { file: 'dynamic-arrays', region: 'my-list' },
  actions: [
    { id: 'add', label: 'Add' },
    { id: 'insert', label: 'Insert vào đầu' },
    { id: 'remove', label: 'RemoveAt(0)' },
  ],
  presets: [
    { label: 'Thêm 5 số', ops: Array(5).fill('add') },
    { label: 'Ca đặc biệt: chèn vào đầu khi đã đầy', ops: ['add', 'add', 'insert'] },
  ],
  blocked(ops, id) {
    const count = countAfter(ops);
    if (id === 'remove') {
      if (count === 0) return 'Danh sách đang rỗng: gọi RemoveAt(0) lúc này sẽ ném ArgumentOutOfRangeException.';
    } else if (count === MAX_COUNT) {
      return `Hình chỉ vẽ tới ${MAX_COUNT} số. Bấm RemoveAt(0) hoặc về đầu để làm lại.`;
    }
    if (ops.length === MAX_OPS) return 'Đã bấm khá nhiều rồi. Bấm về đầu để làm lại.';
    return undefined;
  },
  frames,
} satisfies ActionsViz as ActionsViz;
