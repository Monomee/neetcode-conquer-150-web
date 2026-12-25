import type { Block, Node } from '../layout';
import type { ArrayRow, ViewState } from '../types';

const LABEL = 24;
const INDEX = 20;
const POINTER = 20;
const CHAR = 8.4; // bề rộng một ký tự của tên con trỏ

export const arrayColumns = (row: ViewState['rows'][number]) =>
  row.kind === 'array'
    ? Math.max(row.cells.length, ...(row.pointers ?? []).map(({ index }) => index + 1)) + (row.shift ?? 0)
    : row.kind === 'bars'
      ? row.bars.length
      : 0;

/** Hàng ô vuông: chỉ số nằm dưới, con trỏ nằm dưới chỉ số. */
export function arrayNodes(row: ArrayRow, cell: number): Block {
  const x = (index: number) => (index + (row.shift ?? 0)) * cell;
  const nodes: Node[] = [
    { key: `${row.id}/label`, kind: 'label', x: 0, y: LABEL / 2 - 2, text: row.label },
  ];
  const box = { y: LABEL, w: cell, h: cell };
  row.cells.forEach((_, i) =>
    nodes.push(
      { key: `${row.id}/slot${i}`, kind: 'slot', x: x(i), ...box, row: row.id },
      {
        key: `${row.id}/index${i}`,
        kind: 'index',
        x: x(i) + cell / 2,
        y: LABEL + cell + INDEX / 2,
        text: row.indexes?.[i] ?? String(i),
      },
    ),
  );
  row.cells.forEach((item, i) => {
    if (item) nodes.push({ ...item, kind: 'token', x: x(i), ...box });
  });

  if (row.window && row.window.from <= row.window.to) {
    const { from, to, mark } = row.window;
    nodes.push({
      key: `${row.id}/window`,
      kind: 'window',
      x: x(from),
      y: LABEL - 1,
      w: (to - from + 1) * cell,
      h: cell + 2,
      mark,
    });
  }

  // Hai con trỏ đứng sát mà tên dài thì tên sau xuống một dòng, để không đè lên nhau.
  const byIndex = [...Map.groupBy(row.pointers ?? [], (pointer) => pointer.index)].sort(([a], [b]) => a - b);
  let lines = 1;
  let end = -Infinity;
  for (const [index, pointers] of byIndex) {
    const text = `▲ ${pointers.map((pointer) => pointer.label).join(', ')}`;
    const half = (text.length * CHAR) / 2;
    const center = Math.max(half, x(index) + cell / 2); // đừng tràn mép trái
    const crowded = center - half < end;
    if (crowded) lines = 2;
    else end = center + half + 4;
    nodes.push({
      key: `${row.id}/pointer-${pointers[0]!.label}`,
      kind: 'pointer',
      x: center,
      y: LABEL + cell + INDEX + POINTER / 2 + (crowded ? POINTER : 0),
      text,
    });
  }
  return { nodes, height: LABEL + cell + INDEX + (row.pointers ? POINTER * lines : 0) };
}
