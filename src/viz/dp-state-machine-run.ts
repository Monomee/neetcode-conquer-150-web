import type { Frame, StepsViz, Values } from './core/types';
import { marketInputs, readMarket, trade } from './dp-state-machine';

function frames(values: Values): Frame[] {
  const { prices, fee } = readMarket(values);
  const days = trade(prices, fee);
  const frame = (day: number, note: string, line: string, vars: Frame['vars'] = {}): Frame => ({
    view: {
      rows: [
        { kind: 'array', id: 'prices', label: 'prices', cells: prices.map((x, i) => ({ key: `p${i}`, text: String(x), mark: line === 'done' ? undefined : i === day ? 'now' : i < day ? 'held' : undefined })) },
        {
          kind: 'array',
          id: 'state',
          label: 'Chỉ nhớ hai con số',
          indexes: ['free', 'hold'],
          cells: [
            { key: 'free', text: String(days[day]!.free), mark: line === 'done' ? 'done' : days[day]!.sold ? 'now' : undefined },
            { key: 'hold', text: String(days[day]!.hold), mark: line !== 'done' && days[day]!.bought ? 'now' : undefined },
          ],
        },
      ],
    },
    note,
    line,
    vars,
  });
  const last = days.length - 1;
  return [
    ...days.map(({ free, hold, sold, bought }, i) =>
      i === 0
        ? frame(0, `Chưa cầm gì: 0. Mua ngay ngày đầu: -${prices[0]}.`, 'start')
        : frame(i, `Giá ${prices[i]}. ${sold ? `Bán thì hơn: free lên ${free}.` : `Bán không hơn: free vẫn ${free}.`} ${bought ? `Mua hôm nay tốt hơn: hold thành ${hold}.` : `Mua không lợi hơn: hold vẫn ${hold}.`}`, 'day', { i, price: prices[i]! }),
    ),
    frame(last, 'Hết ngày. Còn cầm cổ phiếu thì chưa thu được tiền, nên đáp án là free.', 'done', { 'Trả về': days[last]!.free }),
  ];
}

export default {
  kind: 'steps',
  sample: { file: 'dp-state-machine', region: 'fee' },
  inputs: marketInputs,
  presets: [
    { label: 'Dữ liệu mẫu', values: { prices: '1, 3, 2, 8, 4, 9', fee: '2' } },
    { label: 'Ca đặc biệt: phí quá cao', values: { prices: '3, 5, 4, 6', fee: '5' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
