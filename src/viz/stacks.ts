import type { ActionsViz, Cell, Frame } from './core/types';

const ROOM = 5;
const MAX_PUSHES = 8;

const heightAfter = (ops: string[]) =>
  ops.reduce((height, op) => height + (op === 'push' ? 1 : op === 'pop' ? -1 : 0), 0);

function frames(ops: string[]): Frame[] {
  const result: Frame[] = [];
  const plates: Cell[] = [];
  const gone: Cell[] = [];
  let pushes = 0;

  const push = (note: string, line?: string, look = false) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'stack',
            id: 'plates',
            label: 'plates',
            room: ROOM,
            items: plates.map((plate, i) => ({
              ...plate,
              mark: look && i === plates.length - 1 ? 'now' : 'held',
            })),
          },
          {
            kind: 'array',
            id: 'gone',
            label: 'Đã lấy ra, theo thứ tự',
            cells: Array.from({ length: MAX_PUSHES }, (_, i) => gone[i] ?? null),
          },
        ],
      },
      note,
      line,
      vars: { Count: plates.length },
    });

  push('Chưa có đĩa nào. Bấm Push để đặt đĩa đầu tiên.');
  for (const op of ops) {
    const top = plates.at(-1);
    if (op === 'push') {
      const text = String(++pushes * 10);
      plates.push({ key: `plate${pushes}`, text });
      push(
        top
          ? `Push(${text}): đặt lên trên ${top.text}. Từ giờ muốn lấy ${top.text} thì phải lấy ${text} ra trước.`
          : `Push(${text}): stack đang rỗng nên ${text} vừa là đáy vừa là đỉnh.`,
        'push',
        true,
      );
    } else if (op === 'pop') {
      gone.push(plates.pop()!);
      const next = plates.at(-1);
      push(
        `Pop(): lấy ra ${top!.text}, chiếc vào sau cùng. ${next ? `Đỉnh mới là ${next.text}.` : 'Stack lại rỗng.'}`,
        'pop',
      );
    } else push(`Peek(): xem ${top!.text} ở đỉnh nhưng không lấy ra, chồng đĩa giữ nguyên.`, 'peek', true);
  }
  return result;
}

export default {
  kind: 'actions',
  sample: { file: 'stacks', region: 'basics' },
  actions: [
    { id: 'push', label: 'Push' },
    { id: 'pop', label: 'Pop' },
    { id: 'peek', label: 'Peek' },
  ],
  presets: [
    { label: 'Đặt 3 đĩa rồi lấy hết', ops: ['push', 'push', 'push', 'pop', 'pop', 'pop'] },
    { label: 'Ca đặc biệt: đặt và lấy xen kẽ', ops: ['push', 'push', 'pop', 'push', 'pop', 'peek', 'pop'] },
  ],
  blocked(ops, id) {
    const height = heightAfter(ops);
    if (id !== 'push') {
      return height === 0
        ? `Stack đang rỗng: gọi ${id === 'pop' ? 'Pop' : 'Peek'}() lúc này sẽ ném InvalidOperationException.`
        : undefined;
    }
    if (height === ROOM) return `Hình chỉ vẽ tới ${ROOM} đĩa. Bấm Pop để lấy bớt ra.`;
    if (ops.filter((op) => op === 'push').length === MAX_PUSHES) {
      return `Đã đặt đủ ${MAX_PUSHES} đĩa. Bấm về đầu để làm lại.`;
    }
    return undefined;
  },
  frames,
} satisfies ActionsViz as ActionsViz;
