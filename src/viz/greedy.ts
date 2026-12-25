import { InputError, readInts } from './core/input';
import type { ArrayRow, DirectViz, Frame, Mark, Values } from './core/types';

const MOST = 9;

function show(values: Values): Frame {
  const coins = [...new Set(readInts(values, 'coins', 4))].sort((a, b) => b - a);
  if (coins.at(-1) !== 1) throw new InputError('coins', 'Nhập các số dương và phải có xu 1, để lúc nào cũng đổi được.');
  const amount = Number(values.amount);
  const greedy: number[] = [];
  let left = amount;
  for (const coin of coins) for (; left >= coin; left -= coin) greedy.push(coin);

  // Thử hết bằng quy hoạch động: cách ít xu nhất cho từng số tiền.
  const fewest: number[][] = [[]];
  for (let c = 1; c <= amount; c++) {
    const options = coins.filter((coin) => coin <= c).map((coin) => [...fewest[c - coin]!, coin]);
    fewest.push(options.reduce((a, b) => (b.length < a.length ? b : a)));
  }
  const best = fewest[amount]!.sort((a, b) => b - a);
  const lost = greedy.length > best.length;
  const row = (id: string, label: string, list: number[], mark: Mark): ArrayRow => ({
    kind: 'array',
    id,
    label,
    indexes: Array.from({ length: MOST }, () => ''),
    cells: Array.from({ length: MOST }, (_, i) => (list[i] === undefined ? null : { key: `${id}${i}`, text: String(list[i]), mark })),
  });
  return {
    view: {
      rows: [row('greedy', 'Tham lam: luôn lấy xu to nhất còn vừa', greedy, lost ? 'wrong' : 'done'), row('best', 'Ít xu nhất, tìm bằng cách thử hết', best, 'done')],
    },
    note: lost
      ? `Tham lam thua ở số tiền ${amount}: lấy ngay xu ${greedy[0]} thì phần còn lại phải đổi bằng nhiều xu nhỏ. Đây là một phản ví dụ.`
      : `Số tiền ${amount}: tham lam cũng ra ít xu nhất. Kéo thanh để tìm chỗ nó thua.`,
    vars: { 'Tham lam': `${greedy.length} đồng`, 'Ít nhất': `${best.length} đồng` },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'coins', label: 'Bộ xu', hint: 'Tối đa 4 loại, phải có xu 1' }],
  presets: [
    { label: 'Bộ xu 1, 3, 4', values: { coins: '1, 3, 4', amount: '5' } },
    { label: 'Bộ xu 1, 2, 5: không thua', values: { coins: '1, 2, 5', amount: '9' } },
  ],
  sliders: [{ id: 'amount', label: 'Số tiền', stops: Array.from({ length: MOST }, (_, i) => i + 1) }],
  show,
} satisfies DirectViz as DirectViz;
