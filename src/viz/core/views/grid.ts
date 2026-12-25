import type { Block, Node } from '../layout';
import type { GridRow } from '../types';

const LABEL = 22;
const HEAD = 20; // chỗ cho số hàng, số cột
const MAX_CELL = 46;

/** Lưới ô vuông: số cột ở trên, số hàng ở bên trái. */
export function gridNodes({ id, label, cells, rowNames, colNames }: GridRow, width: number): Block {
  const columns = Math.max(1, ...cells.map((row) => row.length));
  const side = Math.max(HEAD, 9 * Math.max(...(rowNames ?? ['']).map((name) => name.length)));
  const cell = Math.min(MAX_CELL, (width - side) / columns);
  const top = LABEL + HEAD;
  const nodes: Node[] = [{ key: `${id}/label`, kind: 'label', x: 0, y: LABEL / 2 - 2, text: label }];
  const tokens: Node[] = [];
  for (let c = 0; c < columns; c++) {
    nodes.push({ key: `${id}/col${c}`, kind: 'index', x: side + (c + 0.5) * cell, y: LABEL + HEAD / 2, text: colNames?.[c] ?? String(c) });
  }
  cells.forEach((row, r) => {
    const y = top + r * cell;
    nodes.push({ key: `${id}/row${r}`, kind: 'index', x: side / 2, y: y + cell / 2, text: rowNames?.[r] ?? String(r) });
    row.forEach((item, c) => {
      const box = { x: side + c * cell, y, w: cell, h: cell };
      nodes.push({ key: `${id}/slot${r}-${c}`, kind: 'slot', ...box, row: id });
      if (item) tokens.push({ ...item, kind: 'token', ...box });
    });
  });
  return { nodes: [...nodes, ...tokens], height: top + cells.length * cell };
}
