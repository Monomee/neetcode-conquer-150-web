import type { Block, Node } from '../layout';
import type { ArrayRow, ViewState } from '../types';

const LABEL = 24;
const INDEX = 20;
const POINTER = 20;

export const arrayColumns = (row: ViewState['rows'][number]) =>
  row.kind === 'array' ? row.cells.length + (row.shift ?? 0) : 0;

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
        text: String(i),
      },
    ),
  );
  row.cells.forEach((item, i) => {
    if (item) nodes.push({ ...item, kind: 'token', x: x(i), ...box });
  });

  const byIndex = Map.groupBy(row.pointers ?? [], (pointer) => pointer.index);
  for (const [index, pointers] of byIndex) {
    nodes.push({
      key: `${row.id}/pointer-${pointers[0]!.label}`,
      kind: 'pointer',
      x: x(index) + cell / 2,
      y: LABEL + cell + INDEX + POINTER / 2,
      text: `▲ ${pointers.map((pointer) => pointer.label).join(', ')}`,
    });
  }
  return { nodes, height: LABEL + cell + INDEX + (row.pointers ? POINTER : 0) };
}
