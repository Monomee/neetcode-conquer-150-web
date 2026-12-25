import type { DirectViz, Frame, GraphRow, Mark, Values } from './core/types';

type Shape = { points: [number, number][]; edges: [number, number][] };
const SHAPES: Record<string, Shape> = {
  // Mái nhà ở trên, hình vuông có hai đường chéo ở dưới.
  envelope: { points: [[0.6, 3.2], [3.4, 3.2], [3.4, 1.3], [0.6, 1.3], [2, 0.1]], edges: [[0, 1], [1, 2], [0, 2], [0, 3], [1, 3], [3, 4], [2, 4], [2, 3]] },
  square: { points: [[0.6, 2.8], [3.4, 2.8], [3.4, 0.4], [0.6, 0.4]], edges: [[0, 1], [1, 2], [2, 3], [0, 3], [0, 2], [1, 3]] },
  // Hai tam giác chung một đỉnh.
  bow: { points: [[0.2, 0.4], [0.2, 2.8], [2, 1.6], [3.8, 0.4], [3.8, 2.8]], edges: [[0, 1], [1, 2], [0, 2], [2, 3], [3, 4], [2, 4]] },
};
export const shapeOf = (values: Values) => SHAPES[values.shape ?? ''] ?? SHAPES.envelope!;
export const other = ([a, b]: [number, number], v: number) => (a === v ? b : b === v ? a : undefined);

export function shapeRow({ points, edges }: Shape, label: string, used: Set<number>, node: (v: number) => { mark?: Mark; badge?: string }, last?: number): GraphRow {
  return {
    kind: 'graph',
    id: 'shape',
    label,
    columns: 5,
    rows: Math.max(...points.map(([, y]) => y)) + 1,
    nodes: points.map(([x, y], v) => ({ key: `v${v}`, text: String(v), x, y, ...node(v), badgeLeft: x < 1 })),
    edges: edges.map(([a, b], e) => ({ key: `e${a}-${b}`, from: `v${a}`, to: `v${b}`, mark: e === last ? 'now' : used.has(e) ? 'out' : undefined })),
    round: true,
    arrows: false,
  };
}

function show(values: Values): Frame {
  const shape = shapeOf(values);
  const path = [...(values.path ?? '')].map(Number);
  const used = new Set<number>();
  let last: number | undefined;
  path.slice(1).forEach((to, i) => {
    last = shape.edges.findIndex((edge, e) => !used.has(e) && other(edge, path[i]!) === to);
    used.add(last);
  });
  const left = (v: number) => shape.edges.filter((edge, e) => !used.has(e) && edge.includes(v)).length;
  const at = path.at(-1);
  const rest = shape.edges.length - used.size;
  const stuck = at !== undefined && rest > 0 && left(at) === 0;
  const odd = shape.points.map((_, v) => v).filter((v) => shape.edges.filter((edge) => edge.includes(v)).length % 2);
  return {
    view: {
      rows: [
        shapeRow(shape, 'Số cạnh đỉnh: còn mấy cạnh chưa vẽ', used, (v) => ({ badge: String(left(v)), mark: v === at ? (stuck ? 'wrong' : rest ? 'now' : 'done') : at !== undefined && shape.edges.some((edge, e) => !used.has(e) && other(edge, at) === v) ? 'held' : undefined }), last),
      ],
    },
    note:
      at === undefined
        ? 'Bấm một đỉnh để đặt bút, rồi bấm lần lượt các đỉnh kế tiếp.'
        : rest === 0
          ? `Xong! Vẽ hết ${shape.edges.length} cạnh bằng một nét.`
          : stuck
            ? `Kẹt ở đỉnh ${at}, còn ${rest} cạnh chưa vẽ. Bấm lại đỉnh vừa rời để lùi một bước.`
            : `Đang ở đỉnh ${at}. Đi tiếp được tới các đỉnh xanh dương.`,
    vars: { 'Đường đã vẽ': path.join(' ') || 'chưa có', 'Đỉnh bậc lẻ': odd.join(', ') || 'không có' },
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'Phong bì', values: { shape: 'envelope', path: '' } },
    { label: 'Hai tam giác', values: { shape: 'bow', path: '' } },
    { label: 'Ca đặc biệt: vuông hai đường chéo', values: { shape: 'square', path: '' } },
  ],
  pick(values, key) {
    const v = /^v(\d)$/.exec(key)?.[1];
    if (!v) return undefined;
    const path = values.path ?? '';
    const { edges } = shapeOf(values);
    const drawn = [...path].slice(1).map((to, i) => [path[i], to].sort().join('-'));
    const next = [path.at(-1), v].sort().join('-');
    if (!path) return { ...values, path: v };
    if (path.at(-2) === v) return { ...values, path: path.slice(0, -1) }; // hình không có hai cạnh song song nên chỉ có thể là lùi
    return edges.some((edge) => edge.join('-') === next) && !drawn.includes(next) ? { ...values, path: path + v } : undefined;
  },
  show,
} satisfies DirectViz as DirectViz;
