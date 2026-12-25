import { groupsOf, linkKey, MAX_VERTICES, neighborsOf, networkRow, numbered, readLinks, togglePair } from './core/network';
import type { Link } from './core/network';
import type { DirectViz, Frame, Values } from './core/types';

function reaches(from: string, to: string, links: Link[], directed: boolean): boolean {
  const seen = new Set([from]);
  for (const name of seen) for (const next of neighborsOf(name, links, directed)) seen.add(next);
  return seen.has(to);
}

function show(values: Values): Frame {
  const directed = values.directed === '1';
  const links = readLinks(values, 'edges', { directed });
  const names = numbered(links, 'edges', Number(values.n));
  // Cạnh nằm trên chu trình khi bỏ nó đi vẫn còn đường quay về.
  const inCycle = new Set(
    links.filter((link) => reaches(link.to, link.from, links.filter((other) => other !== link), directed)).map(linkKey),
  );
  const parts = groupsOf(names, links).length;
  const { from } = values;
  return {
    view: {
      rows: [
        networkRow(names, links, {
          id: 'graph',
          label: directed ? 'Có hướng: chỉ đi theo mũi tên' : 'Vô hướng: đi được cả hai chiều',
          directed,
          mark: (name) => (name === from ? 'held' : undefined),
          edge: (link) => (inCycle.has(linkKey(link)) ? 'now' : undefined),
        }),
      ],
    },
    note: from
      ? `Đang chọn đỉnh ${from}. Bấm một đỉnh khác để nối, hoặc để bỏ cạnh đã có.`
      : inCycle.size
        ? 'Các cạnh màu vàng nằm trên chu trình. Bấm hai đỉnh để nối hoặc bỏ nối.'
        : 'Bấm hai đỉnh để nối chúng, bấm lại cặp đó thì bỏ cạnh.',
    vars: {
      [directed ? 'Liên thông (bỏ qua chiều)' : 'Liên thông']: parts === 1 ? 'có' : `không, ${parts} phần`,
      'Có chu trình': inCycle.size ? 'có' : 'không',
      ...(!directed && { 'Là cây': parts === 1 && !inCycle.size ? 'có' : 'không' }),
    },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'edges', label: 'Các cạnh', hint: `Tối đa 10 cạnh, đỉnh từ 0 đến ${MAX_VERTICES - 1}` }],
  presets: [
    { label: 'Vô hướng', values: { edges: '0-1, 1-2, 2-0, 3-4', n: '6', directed: '0', from: '' } },
    { label: 'Có hướng', values: { directed: '1', from: '' } },
    { label: 'Ca đặc biệt: một cái cây', values: { edges: '0-1, 0-2, 1-3, 1-4', n: '5', directed: '0', from: '' } },
  ],
  sliders: [{ id: 'n', label: 'Số đỉnh', stops: [2, 3, 4, 5, 6, 7] }],
  pick: (values, key) => togglePair(values, 'edges', key, values.directed === '1'),
  show,
} satisfies DirectViz as DirectViz;
