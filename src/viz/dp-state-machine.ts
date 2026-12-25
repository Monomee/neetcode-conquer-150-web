import { InputError, readInt, readInts } from './core/input';
import type { DirectViz, Frame, Mark, Values } from './core/types';

const MOST = 7;

export function readMarket(values: Values): { prices: number[]; fee: number } {
  const prices = readInts(values, 'prices', MOST);
  if (!prices.length || prices.some((x) => x < 0)) throw new InputError('prices', 'Nhập ít nhất một giá, không giá nào âm.');
  const fee = readInt(values, 'fee');
  if (fee < 0) throw new InputError('fee', 'Phí không được âm.');
  return { prices, fee };
}
export const marketInputs = [
  { id: 'prices', label: 'prices', hint: `Tối đa ${MOST} ngày` },
  { id: 'fee', label: 'fee', hint: 'Phí mỗi lần bán' },
];

type Day = { free: number; hold: number; sold: boolean; bought: boolean };
export function trade(prices: number[], fee: number): Day[] {
  const days: Day[] = [{ free: 0, hold: -prices[0]!, sold: false, bought: true }];
  for (const price of prices.slice(1)) {
    const { free, hold } = days.at(-1)!;
    const [sell, buy] = [hold + price - fee, free - price];
    days.push({ free: Math.max(free, sell), hold: Math.max(hold, buy), sold: sell > free, bought: buy > hold });
  }
  return days;
}

function show(values: Values): Frame {
  const { prices, fee } = readMarket(values);
  const days = trade(prices, fee);
  const day = Math.min(Number(values.day), prices.length - 1);
  const { free, hold, sold, bought } = days[day]!;
  const before = days[day - 1];
  const price = prices[day]!;
  const mark = (r: number, d: number): Mark | undefined =>
    d === day ? 'now' : before && d === day - 1 && (r === 1 ? !sold || bought : sold || !bought) ? 'held' : undefined;
  const table = (r: number, pick: (day: Day) => number) => days.map((it, d) => (d <= day ? { key: `t${r}-${d}`, text: String(pick(it)), mark: mark(r, d) } : null));
  return {
    view: {
      rows: [
        {
          kind: 'graph',
          id: 'states',
          label: `Ngày ${day}, giá ${price}. Vàng là cách được chọn`,
          columns: 4,
          rows: 2,
          nodes: [
            { key: 'free', text: String(free), note: 'không cầm', x: 0.4, y: 0.6 },
            { key: 'hold', text: String(hold), note: 'đang cầm', x: 3, y: 0.6 },
          ],
          edges: [
            { key: 'buy', from: 'free', to: 'hold', shift: -7, text: `mua -${price}`, mark: bought ? 'now' : undefined },
            { key: 'sell', from: 'hold', to: 'free', shift: -7, text: `bán +${price} -${fee}`, mark: sold ? 'now' : undefined },
            { key: 'stay-free', from: 'free', to: 'free', arc: 0.8, text: 'chờ', mark: sold ? undefined : 'now' },
            { key: 'stay-hold', from: 'hold', to: 'hold', arc: 0.8, text: 'giữ', mark: bought ? undefined : 'now' },
          ],
        },
        {
          kind: 'grid',
          id: 'table',
          label: 'Tiền tốt nhất theo ngày',
          rowNames: ['giá', 'không', 'cầm'],
          cells: [prices.map((x, d) => ({ key: `p${d}`, text: String(x), mark: d === day ? 'now' : undefined })), table(1, (it) => it.free), table(2, (it) => it.hold)],
        },
      ],
    },
    note: !before
      ? `Ngày đầu: không cầm thì có 0. Mua luôn thì còn -${price}.`
      : `Không cầm: chờ được ${before.free}, bán được ${before.hold} + ${price} - ${fee} = ${before.hold + price - fee}. Đang cầm: giữ được ${before.hold}, mua được ${before.free} - ${price} = ${before.free - price}.`,
    vars: { 'Không cầm': free, 'Đang cầm': hold },
  };
}

export default {
  kind: 'direct',
  inputs: marketInputs,
  presets: [
    { label: 'Dữ liệu mẫu', values: { prices: '1, 3, 2, 8, 4, 9', fee: '2', day: '3' } },
    { label: 'Ca đặc biệt: giá chỉ giảm', values: { prices: '9, 7, 4, 2', fee: '1', day: '3' } },
  ],
  sliders: [{ id: 'day', label: 'Ngày', stops: Array.from({ length: MOST }, (_, i) => i) }],
  show,
} satisfies DirectViz as DirectViz;
