import { InputError } from './input';
import type { GraphRow, Mark, Values } from './types';

/** Cạnh của đồ thị. Có hướng thì đi từ `from` tới `to`. */
export type Link = { from: string; to: string; weight?: number };
const CENTER = { x: 2.5, y: 1.6 };
export const MAX_VERTICES = 7;

/** Đọc danh sách cạnh như "0-1, 1-2", có trọng số thì "0-1:5". Cạnh lặp lại thì bỏ. */
export function readLinks(values: Values, field: string, { directed = false, weighted = false, max = 10 } = {}): Link[] {
  const sample = weighted ? '0-1:5' : '0-1';
  const links = new Map<string, Link>();
  for (const part of (values[field] ?? '').normalize('NFC').split(/[\s,]+/).filter(Boolean)) {
    const [, from, to, weight] = /^([\p{L}\d]{1,4})-([\p{L}\d]{1,4})(?::(-?\d{1,2}))?$/u.exec(part) ?? [];
    if (!from || !to || weighted !== (weight !== undefined)) throw new InputError(field, `"${part}" chưa đúng dạng. Ví dụ đúng: ${sample}.`);
    if (from === to) throw new InputError(field, `Cạnh ${part} nối một đỉnh với chính nó, hình này không vẽ được.`);
    const key = directed ? `${from}-${to}` : [from, to].sort().join('-');
    if (!links.has(key)) links.set(key, { from, to, ...(weighted && { weight: Number(weight) }) });
  }
  if (links.size > max) throw new InputError(field, `Nhập tối đa ${max} cạnh để hình đọc được.`);
  return [...links.values()];
}

/** Đỉnh đánh số từ 0 tới số lớn nhất có trong cạnh, hoặc nhiều hơn nếu `least` lớn hơn. */
export function numbered(links: Link[], field: string, least = 1): string[] {
  const numbers = links.flatMap(({ from, to }) => [Number(from), Number(to)]);
  if (numbers.some((x) => !(x >= 0 && x < MAX_VERTICES))) throw new InputError(field, `Đỉnh đánh số từ 0 đến ${MAX_VERTICES - 1}.`);
  return Array.from({ length: Math.max(least, ...numbers.map((x) => x + 1)) }, (_, i) => String(i));
}

export const neighborsOf = (name: string, links: Link[], directed = false): string[] =>
  links.flatMap(({ from, to }) => (from === name ? [to] : !directed && to === name ? [from] : []));

/** Mỗi phần tử là một nhóm đỉnh đi tới được nhau, không kể chiều mũi tên. */
export function groupsOf(names: string[], links: Link[]): string[][] {
  const seen = new Set<string>();
  return names.flatMap((start) => {
    if (seen.has(start)) return [];
    const group = [start];
    seen.add(start);
    for (const name of group) {
      for (const next of neighborsOf(name, links)) if (!seen.has(next)) (seen.add(next), group.push(next));
    }
    return [group];
  });
}

export const vertexKey = (name: string) => `v${name}`;
export const linkKey = ({ from, to }: Link) => `e${from}-${to}`;

type Look = {
  id: string;
  label: string;
  directed?: boolean;
  mark?: (name: string) => Mark | undefined;
  badge?: (name: string) => string | undefined; // chữ nhỏ cạnh đỉnh, như bậc hay khoảng cách
  edge?: (link: Link) => Mark | undefined;
};

/** Xếp đỉnh trên một vòng, nên cạnh không bao giờ đi xuyên qua đỉnh khác. */
export function networkRow(names: string[], links: Link[], { id, label, directed = false, mark, badge, edge }: Look): GraphRow {
  const pad = badge ? 0.45 : 0;
  const pairs = new Set(links.map(({ from, to }) => `${from}-${to}`));
  return {
    kind: 'graph',
    id,
    label,
    columns: 6 + 2 * pad,
    rows: 4.2,
    nodes: names.map((text, i) => {
      const angle = -Math.PI / 2 + (2 * Math.PI * i) / names.length;
      const x = names.length === 1 ? 0 : Math.cos(angle);
      return {
        key: vertexKey(text),
        text,
        x: CENTER.x + pad + 2.4 * x,
        y: names.length === 1 ? CENTER.y : CENTER.y + 1.55 * Math.sin(angle),
        mark: mark?.(text),
        badge: badge?.(text),
        badgeLeft: x < -0.01,
      };
    }),
    edges: links.map((link) => ({
      key: linkKey(link),
      from: vertexKey(link.from),
      to: vertexKey(link.to),
      mark: edge?.(link),
      shift: directed && pairs.has(`${link.to}-${link.from}`) ? 5 : 0,
      text: link.weight === undefined ? undefined : String(link.weight),
    })),
    round: true,
    arrows: directed,
  };
}

/** Bấm đỉnh thứ nhất rồi đỉnh thứ hai: chưa có cạnh thì nối, có rồi thì bỏ. Đỉnh đang chọn nằm ở `from`. */
export function togglePair(values: Values, field: string, key: string, directed = false): Values | undefined {
  const name = /^v(.+)$/.exec(key)?.[1];
  if (!name) return undefined;
  const { from } = values;
  if (!from) return { ...values, from: name };
  if (from === name) return { ...values, from: '' };
  const links = readLinks(values, field, { directed });
  const same = (link: Link) => (link.from === from && link.to === name) || (!directed && link.from === name && link.to === from);
  const next = links.some(same) ? links.filter((link) => !same(link)) : [...links, { from, to: name }];
  return { ...values, from: '', [field]: next.map((link) => `${link.from}-${link.to}`).join(', ') };
}

/** Sáu tòa nhà dùng chung cho Prim và Kruskal, để so kết quả. */
export const BUILDINGS = '0-1:4, 0-2:3, 1-2:1, 1-3:2, 2-3:4, 3-4:2, 4-5:6, 2-5:5';
