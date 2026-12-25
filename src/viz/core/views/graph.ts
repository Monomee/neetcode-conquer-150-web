import type { Block, Node } from '../layout';
import type { GraphRow } from '../types';

const LABEL = 22;
const MAX_UNIT = 66;
const MAX_UNIT_ROUND = 50;
const HALF_H = 16;
const CHAR = 8.4; // bề rộng một ký tự của tên con trỏ
const HEAD = 6; // cạnh của đầu mũi tên

/** Nút và mũi tên. Tọa độ nút tính bằng ô: x từ 0 tới columns - 1, y từ 0 tới rows - 1. */
export function graphNodes(row: GraphRow, width: number): Block {
  const { id, label, columns, rows, nodes, edges, round = false, arrows = true } = row;
  const unit = Math.min(round ? MAX_UNIT_ROUND : MAX_UNIT, width / columns);
  const unitY = round ? 50 : 62;
  const longText = nodes.some(({ text }) => text.length > 3);
  const halfW = round ? Math.min(longText ? 20 : HALF_H, unit * 0.44) : Math.min(21, unit * 0.36);
  const halfH = round ? halfW : HALF_H;
  const center = new Map(nodes.map(({ key, x, y }) => [key, { x: (x + 0.5) * unit, y: LABEL + (y + 0.5) * unitY }]));

  /** Từ tâm nút đi theo hướng (dx, dy) thì ra khỏi viền ở đâu. */
  const exit = (dx: number, dy: number, gap = 0) => {
    const length = Math.hypot(dx, dy) || 1;
    const t = round
      ? halfW / length
      : Math.min(dx === 0 ? Infinity : halfW / Math.abs(dx), dy === 0 ? Infinity : halfH / Math.abs(dy));
    return { x: dx * t + (dx / length) * gap, y: dy * t + (dy / length) * gap };
  };

  const drawn: Node[] = [{ key: `${id}/label`, kind: 'label', x: 0, y: LABEL / 2 - 2, text: label }];
  for (const { key, from, to, mark, shift = 0, arc = 0, text } of edges) {
    const [a, b] = [center.get(from)!, center.get(to)!];
    let start, end, bend;
    if (arc) {
      // Vòng xuống dưới. Nút tự trỏ vào mình thì hai chân vòng cách nhau một chút.
      const [left, right] = from === to ? [halfW * 0.6, -halfW * 0.6] : [0, 0];
      start = { x: a.x + left, y: a.y + halfH };
      end = { x: b.x + right, y: b.y + halfH + 2 };
      bend = { x: (a.x + b.x) / 2, y: Math.max(a.y, b.y) + halfH + arc * unitY };
    } else {
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const length = Math.hypot(dx, dy) || 1;
      const side = { x: (-dy / length) * shift, y: (dx / length) * shift };
      const out = exit(dx, dy);
      const into = exit(-dx, -dy, arrows ? 2 : 0);
      start = { x: a.x + out.x + side.x, y: a.y + out.y + side.y };
      end = { x: b.x + into.x + side.x, y: b.y + into.y + side.y };
      bend = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
    }
    if (text !== undefined) {
      const [dx, dy] = [end.x - start.x, end.y - start.y];
      const length = Math.hypot(dx, dy) || 1;
      drawn.push({ key: `${key}/text`, kind: 'index', x: bend.x + (dy / length) * 10, y: (arc ? (start.y + end.y) / 4 + bend.y / 2 : bend.y) - (dx / length) * 10, text });
    }
    const angle = Math.atan2(end.y - bend.y, end.x - bend.x);
    const wing = (turn: number) =>
      `${(end.x - HEAD * Math.cos(angle + turn)).toFixed(1)} ${(end.y - HEAD * Math.sin(angle + turn)).toFixed(1)}`;
    const point = ({ x, y }: { x: number; y: number }) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    const head = arrows ? `M${wing(0.6)}L${point(end)}L${wing(-0.6)}` : '';
    drawn.push({ key, kind: 'edge', x: 0, y: 0, mark, d: `M${point(start)}Q${point(bend)} ${point(end)}${head}` });
  }

  for (const { x: _x, y: _y, plain, note: _note, badge, badgeLeft, ...cell } of nodes) {
    const at = center.get(cell.key)!;
    if (badge) {
      const kind = badgeLeft ? 'nameBefore' : 'nameAfter';
      const x = at.x + (halfW + 4) * (badgeLeft ? -1 : 1);
      drawn.push({ key: `${cell.key}/${kind}`, kind, x, y: at.y - halfH * 0.4, text: badge });
    }
    drawn.push(
      plain
        ? { key: cell.key, kind: 'index', x: at.x, y: at.y, text: cell.text }
        : { ...cell, kind: 'token', x: at.x - halfW, y: at.y - halfH, w: halfW * 2, h: halfH * 2, round },
    );
  }

  // Tên con trỏ nằm trên nút. Hai tên sát nhau thì tên sau lên cao thêm một dòng.
  const ends = new Map<number, number>();
  for (const { key, note, y } of [...nodes].sort((a, b) => a.x - b.x)) {
    if (!note) continue;
    const at = center.get(key)!;
    const text = `▼ ${note}`;
    const half = (text.length * CHAR) / 2;
    const x = Math.min(width - half, Math.max(half, at.x)); // đừng tràn hai mép
    const crowded = x - half < (ends.get(y) ?? -Infinity);
    if (!crowded) ends.set(y, x + half + 4);
    drawn.push({ key: `${id}/note-${note}`, kind: 'pointer', x, y: at.y - halfH - (crowded ? 28 : 11), text });
  }
  return { nodes: drawn, height: LABEL + rows * unitY };
}
