import { InputError, readInts } from './core/input';
import type { DirectViz, Frame, GraphEdge, GraphNode, Values } from './core/types';

const MOST = 8;

function show(values: Values): Frame {
  const prices = readInts(values, 'prices', 4);
  if (!prices.length || prices.some((x) => x < 0 || x > 12)) throw new InputError('prices', 'Nhập từ 1 đến 4 giá, mỗi giá từ 0 đến 12.');
  const c = Number(values.c);
  const dp = [0];
  const cut = [0]; // khúc được chọn cuối cùng ở mỗi độ dài
  for (let i = 1; i <= MOST; i++) {
    const options = prices.slice(0, i).map((price, at) => dp[i - at - 1]! + price);
    dp.push(Math.max(...options));
    cut.push(options.indexOf(dp[i]!) + 1);
  }
  const pieces: number[] = [];
  const path = new Set([c]);
  for (let at = c; at > 0; at -= cut[at]!) {
    pieces.push(cut[at]!);
    path.add(at - cut[at]!);
  }
  const from = (length: number) => ({ from: `d${c - length}`, to: `d${c}`, arc: 0.4 + 0.28 * length });
  const tried: GraphEdge[] = prices.slice(0, c).map((_, i) => ({ key: `try${i + 1}`, ...from(i + 1), mark: i + 1 === cut[c] ? 'done' : undefined }));
  const chain: GraphEdge[] = [];
  for (let at = c - cut[c]!; at > 0; at -= cut[at]!) {
    const length = cut[at]!;
    chain.push({ key: `use${at}`, from: `d${at - length}`, to: `d${at}`, arc: 0.4 + 0.28 * length, mark: 'done' });
  }
  const nodes = dp.flatMap((value, i): GraphNode[] => [
    { key: `i${i}`, text: String(i), x: i, y: 0, plain: true },
    { key: `d${i}`, text: i <= c ? String(value) : '', x: i, y: 0.55, mark: i === c ? 'now' : path.has(i) ? 'done' : undefined },
  ]);
  const sums = prices.slice(0, c).map((price, i) => `${dp[c - i - 1]} + ${price}`);
  return {
    view: {
      rows: [{ kind: 'graph', id: 'dp', label: 'Độ dài thanh ở trên, giá cao nhất ở trong ô', columns: MOST + 1, rows: 2.4, nodes, edges: [...tried, ...chain] }],
    },
    note: `Thanh dài ${c}: mỗi mũi tên đi vào là một cách chọn khúc cuối. Lấy số lớn nhất của ${sums.join(', ')} là ${dp[c]}.`,
    vars: { 'Giá cao nhất': dp[c]!, 'Các khúc': pieces.reverse().join(' + ') },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'prices', label: 'Giá của khúc dài 1, 2, 3, 4', hint: 'Tối đa 4 số, từ 0 đến 12' }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { prices: '2, 5, 7, 8', c: '4' } },
    { label: 'Ca đặc biệt: chỉ bán khúc 1', values: { prices: '3', c: '5' } },
  ],
  sliders: [{ id: 'c', label: 'Độ dài thanh', stops: Array.from({ length: MOST }, (_, i) => i + 1) }],
  show,
} satisfies DirectViz as DirectViz;
