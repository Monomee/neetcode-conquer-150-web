import type { Block, Node } from '../layout';
import type { BarsRow } from '../types';

const LABEL = 28;
const PLOT = 124;
const SHORTEST = 22; // cột thấp nhất vẫn đủ chỗ cho chữ
const GAP = 6;

/** Cột cao thấp theo giá trị, thẳng hàng với các hàng ô bên dưới. Mũi tên đi ngang tới cột cao hơn. */
export function barNodes({ id, label, bars, arrows, scale }: BarsRow, cell: number): Block {
  if (scale) return signedNodes(id, label, bars, scale, cell);
  const bottom = LABEL + PLOT;
  const tallest = Math.max(1, ...bars.map(({ value }) => value));
  const heightOf = (value: number) => SHORTEST + (value / tallest) * (PLOT - SHORTEST);
  return {
    nodes: [
      { key: `${id}/label`, kind: 'label', x: 0, y: 10, text: label },
      ...bars.map(({ value, ...bar }, i): Node => {
        const h = heightOf(value);
        return { ...bar, text: String(value), kind: 'token', x: i * cell + GAP / 2, y: bottom - h, w: cell - GAP, h };
      }),
      ...arrows.map(({ from, to }): Node => ({
        key: `${id}/arrow${from}`,
        kind: 'arrow',
        x: 0,
        y: 0,
        d: `M${(from + 0.5) * cell} ${bottom - heightOf(bars[from]!.value) - 5}H${to * cell + GAP / 2 - 1}m-6 -4l6 4l-6 4`,
      })),
    ],
    height: bottom,
  };
}

function signedNodes(id: string, label: string, bars: BarsRow['bars'], { min, max }: { min: number; max: number }, cell: number): Block {
  const [low, high] = [Math.max(0, -min), Math.max(0, max)];
  const unit = (PLOT - 2 * SHORTEST) / Math.max(1, low + high);
  const zero = LABEL + SHORTEST + high * unit;
  return {
    nodes: [
      { key: `${id}/label`, kind: 'label', x: 0, y: 10, text: label },
      ...bars.map(({ value, ...bar }, i): Node => {
        const h = SHORTEST + Math.abs(value) * unit;
        return { ...bar, text: String(value), kind: 'token', x: i * cell + GAP / 2, y: value < 0 ? zero : zero - h, w: cell - GAP, h };
      }),
      { key: `${id}/zero`, kind: 'link', x: 0, y: zero, d: `M0 0H${bars.length * cell}` },
    ],
    height: LABEL + PLOT,
  };
}
