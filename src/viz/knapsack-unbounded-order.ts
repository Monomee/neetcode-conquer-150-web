import type { DirectViz, Frame, Values } from './core/types';

const PIECES = [1, 2];

/** Chạy đúng hai vòng lặp, nhưng giữ cả danh sách cách ghép thay vì chỉ giữ số lượng. */
function count(total: number, itemOutside: boolean): string[][] {
  const ways: string[][] = Array.from({ length: total + 1 }, (_, c) => (c ? [] : ['']));
  const add = (piece: number, c: number) => {
    if (c >= piece) ways[c]!.push(...ways[c - piece]!.map((way) => way + piece));
  };
  const capacities = Array.from({ length: total }, (_, i) => i + 1);
  if (itemOutside) for (const piece of PIECES) for (const c of capacities) add(piece, c);
  else for (const c of capacities) for (const piece of PIECES) add(piece, c);
  return ways;
}

function show(values: Values): Frame {
  const total = Number(values.total);
  const itemOutside = values.outer === 'item';
  const ways = count(total, itemOutside);
  const all = count(total, false)[total]!;
  const found = new Set(ways[total]);
  return {
    view: {
      rows: [
        { kind: 'array', id: 'ways', label: `Mọi cách xếp khúc 1 và 2 thành ${total}`, indexes: all.map(() => ''), cells: all.map((way) => ({ key: way, text: way, mark: found.has(way) ? 'done' : 'out' })) },
        { kind: 'array', id: 'dp', label: 'dp: số cách của mỗi độ dài', cells: ways.map((list, c) => ({ key: `dp${c}`, text: String(list.length), mark: c === total ? 'now' : undefined })) },
      ],
    },
    note: itemOutside
      ? 'Xét hết khúc 1 rồi mới tới khúc 2, nên 2 không bao giờ đứng trước 1. Mỗi nhóm chỉ được đếm một lần.'
      : 'Ở mỗi độ dài, khúc cuối là 1 hay 2 đều được. Nên cùng một nhóm mà khác thứ tự vẫn đếm riêng.',
    vars: { 'Số cách đếm được': found.size },
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'Món ở vòng ngoài', values: { outer: 'item', total: '4' } },
    { label: 'Sức chứa ở vòng ngoài', values: { outer: 'capacity' } },
  ],
  sliders: [{ id: 'total', label: 'Tổng', stops: [1, 2, 3, 4] }],
  show,
} satisfies DirectViz as DirectViz;
