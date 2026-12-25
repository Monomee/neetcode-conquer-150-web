import type { Frame, Mark, ViewState } from './types';
import { arrayColumns, arrayNodes } from './views/array';
import { barNodes } from './views/bars';
import { bucketNodes } from './views/buckets';
import { chartNodes } from './views/chart';
import { graphNodes } from './views/graph';
import { gridNodes } from './views/grid';
import { hashNodes } from './views/hash';
import { lineNodes } from './views/line';
import { spanNodes } from './views/spans';
import { stackNodes } from './views/stack';

/** Một phần tử SVG đã có tọa độ. Có `w` và `h` thì là một ô, không thì chỉ là chữ. */
export type Node = {
  key: string;
  kind: 'label' | 'index' | 'pointer' | 'slot' | 'token' | 'name' | 'curve' | 'link' | 'nameBefore' | 'nameAfter' | 'arrow' | 'window' | 'segment' | 'edge';
  x: number;
  y: number;
  w?: number;
  h?: number;
  text?: string;
  mark?: Mark;
  from?: string;
  pulse?: boolean;
  row?: string;
  round?: boolean; // ô tròn
  d?: string; // đường vẽ của 'curve', 'link' và 'arrow'
};
export type Block = { nodes: Node[]; height: number };

const MAX_CELL = 52;
const ROW_GAP = 14;

/** Số ô ngang nhiều nhất trong mọi khung, để cỡ ô không đổi khi đang chạy. */
export const columnsOf = (frames: Frame[]) =>
  Math.max(1, ...frames.flatMap(({ view }) => view.rows.map(arrayColumns)));

function nodesOf(row: ViewState['rows'][number], width: number, cell: number): Block {
  switch (row.kind) {
    case 'array':
      return arrayNodes(row, cell);
    case 'bars':
      return barNodes(row, cell);
    case 'hash':
      return hashNodes(row, width);
    case 'chart':
      return chartNodes(row, width);
    case 'buckets':
      return bucketNodes(row, width);
    case 'graph':
      return graphNodes(row, width);
    case 'grid':
      return gridNodes(row, width);
    case 'line':
      return lineNodes(row, width);
    case 'spans':
      return spanNodes(row, width);
    case 'stack':
      return stackNodes(row, width);
  }
}

export function layout(view: ViewState, width: number, columns: number): Block {
  const cell = Math.min(MAX_CELL, width / columns);
  const nodes: Node[] = [];
  let height = 0;
  for (const row of view.rows) {
    const block = nodesOf(row, width, cell);
    nodes.push(...block.nodes.map((node) => ({ ...node, y: node.y + height })));
    height += block.height + ROW_GAP;
  }
  return { nodes, height: height - ROW_GAP };
}
