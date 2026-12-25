import type { Block, Node } from '../layout';
import type { StackRow } from '../types';

const LABEL = 26;
const HEIGHT = 30;
const STEP = 34;
const MAX_WIDTH = 168;

/** Chồng đứng: đáy ở dưới, đỉnh ở trên. `room` giữ chiều cao cố định để đáy không nhảy. */
export function stackNodes({ id, label, room, items }: StackRow, width: number): Block {
  const w = Math.min(MAX_WIDTH, width * 0.6);
  const bottom = LABEL + room * STEP;
  const yOf = (level: number) => bottom - (level + 1) * STEP + (STEP - HEIGHT) / 2;
  const nodes: Node[] = [
    { key: `${id}/label`, kind: 'label', x: 0, y: 10, text: label },
    { key: `${id}/above`, kind: 'label', x: 0, y: 0, text: '' }, // nơi đĩa mới rơi xuống
    { key: `${id}/base`, kind: 'link', x: 0, y: bottom, d: `M0 0H${w}` },
    ...items.map((item, level): Node => ({
      from: `${id}/above`,
      ...item,
      kind: 'token',
      x: 0,
      y: yOf(level),
      w,
      h: HEIGHT,
    })),
    items.length > 0
      ? { key: `${id}/top`, kind: 'label', x: w + 10, y: yOf(items.length - 1) + HEIGHT / 2, text: '◀ đỉnh' }
      : { key: `${id}/top`, kind: 'label', x: 8, y: bottom - STEP / 2, text: '(rỗng)' },
  ];
  return { nodes, height: bottom + 4 };
}
