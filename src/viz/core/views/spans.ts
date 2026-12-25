import type { Block, Node } from '../layout';
import type { SpansRow } from '../types';

const LABEL = 24;
const HEIGHT = 30;
const STEP = 38;
const TICKS = 20;
const CHAR = 8.4;
const EDGE = 8; // chừa hai đầu trục để số không bị cắt

/** Mỗi làn một hàng thanh ngang, trục thời gian ở dưới cùng. */
export function spanNodes({ id, label, max, lanes, at, drag }: SpansRow, width: number): Block {
  const side = Math.max(...lanes.map(({ name }) => name.length)) * CHAR + 12;
  const unit = (width - side - EDGE) / max;
  const x = (time: number) => side + time * unit;
  const bottom = LABEL + lanes.length * STEP;
  const every = unit < 18 ? 2 : 1;
  const nodes: Node[] = [{ key: `${id}/label`, kind: 'label', x: 0, y: LABEL / 2 - 2, text: label }];
  const bars: Node[] = [];
  for (let time = 0; time <= max; time += every) {
    nodes.push({ key: `${id}/t${time}`, kind: 'index', x: x(time), y: bottom + TICKS / 2, text: String(time) });
  }
  lanes.forEach(({ name, bars: list }, lane) => {
    const y = LABEL + lane * STEP;
    nodes.push({ key: `${id}/lane${lane}`, kind: 'nameAfter', x: 0, y: y + HEIGHT / 2, text: name });
    for (let time = 0; time < max; time++) {
      nodes.push({ key: `${id}/slot${lane}-${time}`, kind: 'slot', x: x(time), y, w: unit, h: HEIGHT, row: lane === drag ? id : undefined });
    }
    for (const { start, end, ...bar } of list) {
      bars.push({ ...bar, kind: 'token', x: x(start), y, w: Math.max(3, (end - start) * unit), h: HEIGHT });
    }
  });
  if (at !== undefined) bars.push({ key: `${id}/at`, kind: 'edge', x: x(at), y: LABEL, d: `M0 -6V${bottom - LABEL}`, mark: 'now' });
  return { nodes: [...nodes, ...bars], height: bottom + TICKS };
}
