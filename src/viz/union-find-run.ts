import { MAX_VERTICES, numbered, readLinks } from './core/network';
import type { Frame, Mark, StepsViz, Values } from './core/types';
import { forestRow, Groups } from './union-find';

function frames(values: Values): Frame[] {
  const links = readLinks(values, 'links');
  const n = numbered(links, 'links').length;
  const groups = new Groups(n);
  const extra: string[] = [];
  const result: Frame[] = [];

  const push = (note: string, line: string, marks: Record<number, Mark> = {}) => {
    const mark = (x: number) => marks[x];
    result.push({
      view: {
        rows: [
          forestRow(groups.parent, mark),
          { kind: 'array', id: 'parent', label: 'parent: gốc thì trỏ vào chính mình', cells: groups.parent.map((x, i) => ({ key: `p${i}`, text: String(x), mark: marks[i] })) },
        ],
      },
      note,
      line,
      vars: { Groups: groups.count, 'Cạnh tạo vòng': extra.join(', ') || 'chưa có' },
    });
  };

  push(`${n} đỉnh là ${n} nhóm. Ai cũng là gốc của mình.`, 'start');
  for (const { from, to } of links) {
    const find = (x: number) =>
      groups.find(x, (child) => push(`Find(${x}): ${child} treo thẳng vào ông của nó là ${groups.parent[child]}. Lần sau leo ngắn hơn.`, 'compress', { [child]: 'now' }));
    const [a, b] = [find(Number(from)), find(Number(to))];
    if (!groups.union(a, b)) {
      extra.push(`${from}-${to}`);
      push(`Union(${from}, ${to}): cả hai cùng có gốc ${a}. Trả về false, cạnh này tạo chu trình.`, 'same', { [Number(from)]: 'wrong', [Number(to)]: 'wrong', [a]: 'wrong' });
      continue;
    }
    const [root, child] = groups.parent[b] === a ? [a, b] : [b, a];
    push(`Union(${from}, ${to}): gốc là ${a} và ${b}. Treo ${child} dưới ${root}, nhóm giờ có ${groups.size[root]} đỉnh.`, 'union', { [root]: 'held', [child]: 'now' });
  }
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'union-find', region: 'union-find' },
  inputs: [{ id: 'links', label: 'Các cạnh, nối theo thứ tự', hint: `Tối đa 10 cạnh, đỉnh từ 0 đến ${MAX_VERTICES - 1}` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { links: '0-1, 2-3, 0-2, 3-4, 1-4' } },
    { label: 'Ca đặc biệt: cạnh thừa', values: { links: '0-1, 1-2, 0-2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
