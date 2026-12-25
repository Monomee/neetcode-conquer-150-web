import type { ActionsViz, Frame } from './core/types';

const N = 3;
const WATCHED = 3; // số được tô vàng để dễ theo dõi

type Move = { label: string; formula: string; to(r: number, c: number): [number, number]; note: string };
const MOVES: Record<string, Move> = {
  transpose: {
    label: 'Chuyển vị',
    formula: '(r, c) → (c, r)',
    to: (r, c) => [c, r],
    note: 'Chuyển vị: hàng thành cột. Các ô trên đường chéo từ góc trái trên đứng yên.',
  },
  mirror: {
    label: 'Lật trái phải',
    formula: `(r, c) → (r, ${N - 1} - c)`,
    to: (r, c) => [r, N - 1 - c],
    note: 'Lật trái phải: mỗi hàng tự đảo ngược, cột giữa đứng yên.',
  },
  flip: {
    label: 'Lật trên dưới',
    formula: `(r, c) → (${N - 1} - r, c)`,
    to: (r, c) => [N - 1 - r, c],
    note: 'Lật trên dưới: hàng đầu đổi chỗ với hàng cuối, hàng giữa đứng yên.',
  },
};

function frames(ops: string[]): Frame[] {
  let grid = Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => r * N + c + 1));
  const find = () => grid.flatMap((row, r) => row.flatMap((x, c) => (x === WATCHED ? [`(${r}, ${c})`] : [])))[0]!;
  const frame = (note: string, line?: string, vars?: Frame['vars']): Frame => ({
    view: {
      rows: [
        {
          kind: 'grid',
          id: 'a',
          label: 'Số ở bên trái là hàng r, ở trên là cột c',
          cells: grid.map((row) => row.map((x) => ({ key: `a${x}`, text: String(x), mark: x === WATCHED ? 'now' : undefined }))),
        },
      ],
    },
    note,
    line,
    vars,
  });

  const result = [frame(`Chọn một phép biến đổi. Theo dõi số ${WATCHED}, đang ở ${find()}.`)];
  for (const op of ops) {
    const { to, note, formula } = MOVES[op]!;
    const before = find();
    const next = grid.map((row) => [...row]);
    grid.forEach((row, r) =>
      row.forEach((x, c) => {
        const [nr, nc] = to(r, c);
        next[nr]![nc] = x;
      }),
    );
    grid = next;
    result.push(
      frame(`${note} Số ${WATCHED} đi từ ${before} tới ${find()}.`, op === 'transpose' ? 'swap' : undefined, {
        'Công thức': formula,
      }),
    );
  }
  return result;
}

export default {
  kind: 'actions',
  sample: { file: 'matrix-inplace', region: 'transpose' },
  actions: Object.entries(MOVES).map(([id, { label }]) => ({ id, label })),
  presets: [
    { label: 'Dữ liệu mẫu: chuyển vị', ops: ['transpose'] },
    { label: 'Ca đặc biệt: chuyển vị hai lần', ops: ['transpose', 'transpose'] },
  ],
  blocked: (ops) => (ops.length >= 12 ? 'Đã đủ 12 lần biến đổi. Bấm về đầu để làm lại.' : undefined),
  frames,
} satisfies ActionsViz as ActionsViz;
