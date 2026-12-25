import { networkRow, numbered, readLinks } from './core/network';
import type { DirectViz, Frame, Values } from './core/types';

export const SAMPLE = '0-1:6, 0-2:5, 2-1:-2, 1-3:1, 3-4:2';
export const farText = (x: number) => (x === Infinity ? '∞' : String(x));

function show(values: Values): Frame {
  const links = readLinks(values, 'links', { directed: true, weighted: true, max: 9 });
  const names = numbered(links, 'links');
  const copy = values.copy === '1';
  const rounds = [names.map((_, i) => (i ? Infinity : 0))];
  for (let round = 1; round < names.length; round++) {
    const dist = [...rounds.at(-1)!];
    const read = copy ? rounds.at(-1)! : dist; // đọc bảng cũ, hay đọc luôn bảng đang sửa
    for (const { from, to, weight } of links) dist[Number(to)] = Math.min(dist[Number(to)]!, read[Number(from)]! + weight!);
    rounds.push(dist);
  }
  const round = Math.min(Number(values.round), rounds.length - 1);
  const changed = (r: number, i: number) => r > 0 && rounds[r]![i] !== rounds[r - 1]![i];
  const fresh = names.filter((_, i) => changed(round, i));
  return {
    view: {
      rows: [
        networkRow(names, links, {
          id: 'graph',
          label: 'Bắt đầu từ đỉnh 0',
          directed: true,
          mark: (name) => (fresh.includes(name) ? 'now' : undefined),
          badge: (name) => farText(rounds[round]![Number(name)]!),
        }),
        {
          kind: 'grid',
          id: 'rounds',
          label: 'Hàng: sau mấy vòng. Cột: đỉnh',
          cells: rounds.map((dist, r) => dist.map((x, i) => ({ key: `r${r}-${i}`, text: r <= round ? farText(x) : '', mark: r > round || !changed(r, i) ? undefined : r === round ? 'now' : 'held' }))),
        },
      ],
    },
    note:
      round === 0
        ? 'Chưa đi cạnh nào nên chỉ biết đỉnh 0.'
        : copy
          ? `Sau vòng ${round}: đường ngắn nhất dùng tối đa ${round} cạnh. ${fresh.length ? `Vừa giảm: đỉnh ${fresh.join(', ')}` : 'Không đỉnh nào giảm nữa'}.`
          : `Sau vòng ${round}: số vừa sửa được dùng luôn trong cùng vòng, nên có đường dài hơn ${round} cạnh. ${fresh.length ? `Vừa giảm: đỉnh ${fresh.join(', ')}` : 'Không đỉnh nào giảm nữa'}.`,
    vars: { 'Khoảng cách': rounds[round]!.map(farText).join(', ') },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'links', label: 'Các cạnh, xét theo thứ tự này', hint: 'Dạng a-b:giá, tối đa 9 cạnh' }],
  presets: [
    { label: 'Đọc từ bản sao', values: { links: SAMPLE, copy: '1', round: '2' } },
    { label: 'Dùng thẳng một mảng', values: { copy: '0' } },
  ],
  sliders: [{ id: 'round', label: 'Vòng', stops: [0, 1, 2, 3, 4, 5, 6] }],
  show,
} satisfies DirectViz as DirectViz;
