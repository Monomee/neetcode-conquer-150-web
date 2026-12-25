import type { Block, Node } from '../layout';
import type { HashRow } from '../types';

const LABEL = 24;
const HEIGHT = 36;
const GAP = 8;
const CHAR = 10;

const boxWidth = (texts: string[]) =>
  16 + CHAR * Math.max(2, ...texts.map((text) => [...text].length));

/** Bảng tra: mỗi mục là hai ô dính nhau, khóa bên trái và giá trị bên phải. */
export function hashNodes(row: HashRow, width: number): Block {
  const nodes: Node[] = [
    { key: `${row.id}/label`, kind: 'label', x: 0, y: LABEL / 2 - 2, text: row.label },
  ];
  if (row.entries.length === 0) {
    nodes.push({ key: `${row.id}/empty`, kind: 'label', x: 0, y: LABEL + HEIGHT / 2, text: '(trống)' });
  }
  const nameWidth = boxWidth(row.entries.map((entry) => entry.name));
  const valueWidth = boxWidth(row.entries.map((entry) => entry.value));
  const step = nameWidth + valueWidth + GAP;
  const perLine = Math.max(1, Math.floor((width + GAP) / step));
  row.entries.forEach(({ key, name, value, mark, from, pulse }, i) => {
    const x = (i % perLine) * step;
    const y = LABEL + Math.floor(i / perLine) * (HEIGHT + GAP);
    const shared = { y, h: HEIGHT, from };
    nodes.push(
      { key: `${key}/name`, kind: 'name', x, w: nameWidth, text: name, ...shared },
      { key, kind: 'token', x: x + nameWidth, w: valueWidth, text: value, mark, pulse, ...shared },
    );
  });
  const lines = Math.max(1, Math.ceil(row.entries.length / perLine));
  return { nodes, height: LABEL + lines * (HEIGHT + GAP) - GAP };
}
