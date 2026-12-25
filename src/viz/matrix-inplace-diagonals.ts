import type { DirectViz, Frame, Values } from './core/types';

const N = 5;
type Mode = { label: string; of(r: number, c: number): number; chosen: number; note: string };
const MODES: Record<string, Mode> = {
  minus: {
    label: 'r - c',
    of: (r, c) => r - c,
    chosen: 0,
    note: 'Đi chéo xuống phải thì r và c cùng tăng 1, nên r - c không đổi. Đường tô xanh có r - c = 0.',
  },
  plus: {
    label: 'r + c',
    of: (r, c) => r + c,
    chosen: N - 1,
    note: `Đi chéo xuống trái thì r tăng 1 còn c giảm 1, nên r + c không đổi. Đường tô xanh có r + c = ${N - 1}.`,
  },
  layer: {
    label: 'Lớp',
    of: (r, c) => Math.min(r, c, N - 1 - r, N - 1 - c),
    chosen: 0,
    note: 'Số của lớp là khoảng cách tới biên gần nhất. Lớp 0 là vòng ngoài cùng, bóc nó ra thì lộ lớp 1.',
  },
};

function show({ mode }: Values): Frame {
  const { of, chosen, note, label } = MODES[mode!]!;
  return {
    view: {
      rows: [
        {
          kind: 'grid',
          id: 'a',
          label: `Mỗi ô ghi giá trị: ${label}`,
          cells: Array.from({ length: N }, (_, r) =>
            Array.from({ length: N }, (_, c) => ({
              key: `a${r}-${c}`,
              text: String(of(r, c)),
              mark: of(r, c) === chosen ? 'held' : undefined,
            })),
          ),
        },
      ],
    },
    note,
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: Object.entries(MODES).map(([mode, { label }]) => ({ label, values: { mode } })),
  show,
} satisfies DirectViz as DirectViz;
