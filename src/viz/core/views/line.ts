import type { Block, Node } from '../layout';
import type { LineRow, Mark } from '../types';

const LABEL = 24;
const HEIGHT = 34;
const ENDS = 20;

/** Trục số từ `min` tới `max`: bên trái `l` là không được, bên phải `r` là được, ở giữa chưa biết. */
export function lineNodes({ id, label, min, max, l, r, guess }: LineRow, width: number): Block {
  const unit = width / (max - min + 1);
  const x = (value: number) => (value - min) * unit;
  const segment = (name: string, from: number, to: number, text: string, mark?: Mark): Node => {
    const w = Math.max(0, (to - from + 1) * unit);
    const fits = w > text.length * 8.6 + 12;
    return { key: `${id}/${name}`, kind: 'segment', x: x(from), y: LABEL, w, h: HEIGHT, text: fits ? text : '', mark };
  };
  const nodes: Node[] = [
    { key: `${id}/label`, kind: 'label', x: 0, y: LABEL / 2 - 2, text: label },
    segment('no', min, l - 1, 'không', 'wrong'),
    segment('yes', r + 1, max, 'được', 'done'),
    segment('open', l, r, l === r ? '' : 'chưa biết', l === r ? 'now' : undefined),
    { key: `${id}/min`, kind: 'index', x: 8, y: LABEL + HEIGHT + ENDS / 2, text: String(min) },
    { key: `${id}/max`, kind: 'index', x: width - 12, y: LABEL + HEIGHT + ENDS / 2, text: String(max) },
  ];
  if (guess !== undefined) {
    const at = Math.min(width - 22, Math.max(22, x(guess) + unit / 2));
    nodes.push(
      { key: `${id}/tick`, kind: 'link', x: x(guess) + unit / 2, y: LABEL, d: `M0 -4V${HEIGHT + 4}` },
      { key: `${id}/guess`, kind: 'pointer', x: at, y: LABEL + HEIGHT + ENDS + 10, text: `▲ ${guess}` },
    );
  }
  return { nodes, height: LABEL + HEIGHT + ENDS + 20 };
}
