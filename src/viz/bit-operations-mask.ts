import type { ActionsViz, ArrayRow, Frame, Mark } from './core/types';

const NAMES = ['Nhảy', 'Bơi', 'Bay', 'Leo'];
const VERBS: Record<string, string> = { on: 'Bật', off: 'Tắt', flip: 'Đảo', check: 'Kiểm tra' };
const MAX_OPS = 12;
const binary = (value: number) => value.toString(2).padStart(NAMES.length, '0');

function row(id: string, label: string, value: number, mark: (bit: number) => Mark | undefined): ArrayRow {
  return {
    kind: 'array',
    id,
    label,
    indexes: NAMES.toReversed(),
    cells: [...binary(value)].map((text, i) => {
      const bit = NAMES.length - 1 - i;
      return { key: `${id}${bit}`, text, mark: mark(bit) };
    }),
  };
}

function frames(ops: string[]): Frame[] {
  let all = 0;
  const has = (value: number, bit: number) => ((value >> bit) & 1) === 1;
  const held = (value: number) => (bit: number) => (has(value, bit) ? ('held' as const) : undefined);
  const result: Frame[] = [
    {
      view: { rows: [row('all', 'all', all, held(all))] },
      note: 'Một số int chứa bốn công tắc. Lúc đầu mọi bit là 0: nhân vật chưa có kỹ năng nào.',
      vars: { all },
    },
  ];
  for (const op of ops) {
    const [verb, text] = op.split('-') as [string, string];
    const bit = Number(text);
    const one = 1 << bit;
    const mask = verb === 'off' ? ~one & 15 : one;
    const before = all;
    if (verb === 'on') all |= one;
    if (verb === 'off') all &= ~one;
    if (verb === 'flip') all ^= one;
    const name = NAMES[bit]!;
    const notes: Record<string, string> = {
      on: `Bật ${name}: OR với mask chỉ có bit ${bit}. ${has(before, bit) ? 'Bit này đã bật sẵn nên không đổi gì.' : 'Các bit khác OR với 0 nên giữ nguyên.'}`,
      off: `Tắt ${name}: AND với ~one, tức mọi bit là 1 trừ bit ${bit}. AND với 1 thì giữ nguyên, với 0 thì tắt.`,
      flip: `Đảo ${name}: XOR với mask. Bit ${bit} từ ${Number(has(before, bit))} thành ${Number(has(all, bit))}, làm lại lần nữa thì về như cũ.`,
      check: `Có ${name} không? AND với mask thì mọi bit khác thành 0. Kết quả ${has(all, bit) ? 'khác 0: có' : 'bằng 0: không có'}.`,
    };
    result.push({
      view: {
        rows: [
          row('all', verb === 'check' ? 'all' : 'all, sau khi đổi', all, (at) => (at === bit ? 'now' : held(all)(at))),
          row('mask', verb === 'off' ? '~one' : 'one', mask, held(mask)),
        ],
      },
      note: notes[verb]!,
      line: verb,
      vars: { all, ...(verb === 'check' && { Has: has(all, bit) ? 'true' : 'false' }) },
    });
  }
  return result;
}

export default {
  kind: 'actions',
  sample: { file: 'bit-operations', region: 'mask' },
  actions: ['on-0', 'on-2', 'off-0', 'flip-1', 'check-2'].map((id) => {
    const [verb, bit] = id.split('-') as [string, string];
    return { id, label: `${VERBS[verb]} ${NAMES[Number(bit)]}` };
  }),
  presets: [
    { label: 'Dữ liệu mẫu', ops: ['on-0', 'on-2', 'check-2', 'off-0', 'flip-1'] },
    { label: 'Ca đặc biệt: đảo hai lần', ops: ['flip-1', 'flip-1'] },
  ],
  blocked: (ops) => (ops.length >= MAX_OPS ? `Đã đủ ${MAX_OPS} thao tác. Bấm về đầu để làm lại.` : undefined),
  frames,
} satisfies ActionsViz as ActionsViz;
