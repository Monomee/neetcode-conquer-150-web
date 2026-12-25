import type { Frame, StepsViz, Values } from './core/types';
import { bagInputs, readBag } from './knapsack-01';

function frames(values: Values): Frame[] {
  const { items, capacity } = readBag(values);
  const dp = Array<number>(capacity + 1).fill(0);
  const result: Frame[] = [];
  let at = -1;
  const push = (note: string, line: string, c?: number, from?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          { kind: 'array', id: 'items', label: 'Các món, nặng/giá', cells: items.map(({ weight, value }, i) => ({ key: `item${i}`, text: `${weight}/${value}`, mark: i === at ? 'now' : i < at ? 'out' : undefined })) },
          { kind: 'array', id: 'dp', label: 'dp[c]: giá trị nhiều nhất với sức chứa c', cells: dp.map((x, i) => ({ key: `dp${i}`, text: String(x), mark: line === 'done' && i === capacity ? 'done' : i === c ? 'now' : i === from ? 'held' : undefined })) },
        ],
      },
      note,
      line,
      vars,
    });

  push('Chưa xét món nào nên mọi ô đều là 0.', 'start');
  for (const { weight: w, value: v } of items) {
    at++;
    push(
      w <= capacity ? `Món nặng ${w}, giá ${v}. Duyệt sức chứa từ ${capacity} lùi về ${w}.` : `Món nặng ${w} vượt sức chứa ${capacity}: vòng lặp không chạy lần nào.`,
      'item',
      undefined,
      undefined,
      { w, v },
    );
    for (let c = capacity; c >= w; c--) {
      const before = dp[c]!;
      const take = dp[c - w]! + v;
      dp[c] = Math.max(before, take);
      push(`Sức chứa ${c}: không lấy thì được ${before}, lấy thì được ${dp[c - w]} + ${v} = ${take}. Giữ ${dp[c]}.`, 'try', c, c - w, { w, v });
    }
  }
  at = items.length;
  push(`Giá trị nhiều nhất là ${dp[capacity]}.`, 'done', undefined, undefined, { 'Trả về': dp[capacity]! });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'knapsack-01', region: 'row' },
  inputs: bagInputs,
  presets: [
    { label: 'Dữ liệu mẫu', values: { items: '2/3, 3/4, 4/5', capacity: '6' } },
    { label: 'Ca đặc biệt: món quá nặng', values: { items: '5/9, 1/2', capacity: '3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
