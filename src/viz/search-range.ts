import type { ActionsViz, Frame } from './core/types';

const SECRET = 37;
const MAX = 100;
const MAX_GUESSES = 40;
const GUESS: Record<string, { label: string; at(l: number, r: number): number }> = {
  half: { label: 'Đoán số ở giữa', at: (l, r) => l + Math.floor((r - l) / 2) },
  quarter: { label: 'Đoán số ở một phần tư', at: (l, r) => l + Math.floor((r - l) / 4) },
  next: { label: 'Đoán số nhỏ nhất còn lại', at: (l) => l },
};

function play(ops: string[]) {
  let [l, r] = [1, MAX];
  return ops.map((op) => {
    const guess = GUESS[op]!.at(l, r);
    const before = r - l + 1;
    const ok = SECRET <= guess;
    if (ok) r = guess;
    else l = guess + 1;
    return { guess, ok, l, r, gone: before - (r - l + 1) };
  });
}

function frames(ops: string[]): Frame[] {
  const row = (l: number, r: number, guess?: number) =>
    ({ kind: 'line', id: 'line', label: 'Số bí mật có nhỏ hơn hoặc bằng x không?', min: 1, max: MAX, l, r, guess }) as const;
  return [
    {
      view: { rows: [row(1, MAX)] },
      note: 'Có một số bí mật từ 1 đến 100. Mỗi lần đoán x, bạn được biết số bí mật có nhỏ hơn hoặc bằng x không.',
      vars: { 'Số lần đoán': 0, 'Còn lại': MAX },
    },
    ...play(ops).map(({ guess, ok, l, r, gone }, i): Frame => {
      const answer = ok
        ? `Đoán ${guess}: được. Mọi số lớn hơn ${guess} cũng được, nên khỏi thử.`
        : `Đoán ${guess}: không. Mọi số nhỏ hơn ${guess} cũng không, nên khỏi thử.`;
      return {
        view: { rows: [row(l, r, guess)] },
        note: l === r ? `${answer} Chỉ còn một số: số bí mật là ${l}.` : `${answer} Loại được ${gone} số.`,
        line: ok ? 'yes' : 'no',
        vars: { 'Số lần đoán': i + 1, 'Còn lại': r - l + 1 },
      };
    }),
  ];
}

export default {
  kind: 'actions',
  sample: { file: 'search-range', region: 'first-true' },
  actions: Object.entries(GUESS).map(([id, { label }]) => ({ id, label })),
  presets: [
    { label: 'Dữ liệu mẫu: luôn đoán giữa', ops: Array<string>(7).fill('half') },
    { label: 'Ca đặc biệt: đoán lần lượt', ops: Array<string>(12).fill('next') },
  ],
  blocked(ops) {
    const last = play(ops).at(-1);
    if (last && last.l === last.r) return `Đã tìm ra số bí mật là ${last.l}. Bấm về đầu để chơi lại.`;
    return ops.length >= MAX_GUESSES ? 'Đoán nhiều quá rồi. Bấm về đầu và thử đoán ở giữa.' : undefined;
  },
  frames,
} satisfies ActionsViz as ActionsViz;
