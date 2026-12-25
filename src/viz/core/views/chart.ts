import type { Block, Node } from '../layout';
import type { ChartRow } from '../types';

const TOP = 28;
const PLOT = 210;
const AXIS = 24;
const SIDE = 84; // chỗ cho tên đường ở bên phải
const LINE = 18;

/** Biểu đồ đường. Tên nằm ngay cạnh đường, các tên không đè lên nhau. */
export function chartNodes({ id, label, xLabel, xMax, yMax, curves }: ChartRow, width: number): Block {
  const right = width - SIDE;
  const bottom = TOP + PLOT;
  const place = ([x, y]: [number, number]) => [(x / xMax) * right, bottom - (y / yMax) * PLOT] as const;

  const nodes: Node[] = [
    { key: `${id}/label`, kind: 'label', x: 0, y: 10, text: label },
    { key: `${id}/axis`, kind: 'link', x: 0, y: 0, d: `M0 ${TOP}V${bottom}H${right}` },
    { key: `${id}/x`, kind: 'label', x: 0, y: bottom + 14, text: xLabel },
  ];
  const names: { key: string; text: string; mark: Node['mark']; from: number; y: number }[] = [];
  for (const { key, label: text, points, mark } of curves) {
    const path = points.map(place);
    const [endX, endY] = path.at(-1)!;
    const d = `M${path.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`;
    nodes.push({ key, kind: 'curve', x: 0, y: 0, d, mark });
    if (endX > right - 1) names.push({ key, text, mark, from: endY, y: endY });
    // Vọt khỏi đỉnh hình trước khi hết trục ngang: tên đứng cạnh chỗ nó đi ra.
    else {
      const left = endX > 70;
      nodes.push({ key: `${key}/name`, kind: left ? 'nameBefore' : 'nameAfter', x: endX + (left ? -8 : 8), y: TOP + 10, text, mark });
    }
  }

  names.sort((a, b) => b.from - a.from);
  names.forEach((name, i) => (name.y = Math.min(name.y, i ? names[i - 1]!.y - LINE : bottom)));
  names.reverse().forEach((name, i) => (name.y = Math.max(name.y, i ? names[i - 1]!.y + LINE : TOP)));
  for (const { key, text, mark, from, y } of names)
    nodes.push(
      { key: `${key}/lead`, kind: 'link', x: 0, y: 0, d: `M${right} ${from}L${right + 8} ${y}` },
      { key: `${key}/name`, kind: 'nameAfter', x: right + 11, y, text, mark },
    );
  return { nodes, height: bottom + AXIS };
}
