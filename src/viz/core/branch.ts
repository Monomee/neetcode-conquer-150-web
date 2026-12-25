import type { GraphEdge, GraphNode, GraphRow, Mark } from './types';

/** Cây có số nhánh tùy ý: cây quyết định, trie, cây cha con. */
export type Branch = { key: string; text: string; children: Branch[] };

type Look = {
  id: string;
  label: string;
  rows?: number;
  columns?: number;
  show?: (node: Branch) => boolean; // chưa hiện thì vẫn chừa chỗ, để cây mọc dần mà không xô lệch
  mark?: (node: Branch) => Mark | undefined;
  badge?: (node: Branch) => string | undefined;
  edge?: (child: Branch) => Mark | undefined;
};

export const branchLevels = (nodes: Branch[]): number =>
  nodes.length ? 1 + Math.max(...nodes.map(({ children }) => branchLevels(children))) : 0;

/** Mỗi lá một cột, cha đứng giữa các con. Nhận nhiều gốc để vẽ cả rừng. */
export function branchRow(roots: Branch[], { id, label, rows, columns, show = () => true, mark, badge, edge }: Look): GraphRow {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  let leaf = 0;
  const place = (node: Branch, y: number): number => {
    const spots = node.children.map((child) => place(child, y + 1));
    const x = spots.length ? (spots[0]! + spots.at(-1)!) / 2 : leaf++;
    if (!show(node)) return x;
    nodes.push({ key: node.key, text: node.text, x, y, mark: mark?.(node), badge: badge?.(node) });
    for (const child of node.children) {
      if (show(child)) edges.push({ key: `${node.key}-${child.key}`, from: node.key, to: child.key, mark: edge?.(child) });
    }
    return x;
  };
  for (const root of roots) place(root, 0);
  return {
    kind: 'graph',
    id,
    label,
    columns: Math.max(1, columns ?? 0, leaf) + (badge ? 0.45 : 0),
    rows: Math.max(1, rows ?? 0, branchLevels(roots)),
    nodes,
    edges,
    round: true,
    arrows: false,
  };
}
