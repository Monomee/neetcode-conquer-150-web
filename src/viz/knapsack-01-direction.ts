import type { DirectViz, Frame, Values } from './core/types';

const WEIGHT = 2;
const VALUE = 3;
const CAPACITY = 6;

function show(values: Values): Frame {
  const down = values.way === 'down';
  const step = Number(values.step);
  const dp = Array<number>(CAPACITY + 1).fill(0);
  const order = Array.from({ length: CAPACITY - WEIGHT + 1 }, (_, i) => (down ? CAPACITY - i : WEIGHT + i));
  let c: number | undefined;
  for (c of order.slice(0, step)) dp[c] = Math.max(dp[c]!, dp[c - WEIGHT]! + VALUE);
  const source = c === undefined ? undefined : c - WEIGHT;
  const times = dp.map((x) => x / VALUE);
  return {
    view: {
      rows: [
        { kind: 'array', id: 'dp', label: 'dp, chỉ có một món nặng 2 giá 3', cells: dp.map((x, i) => ({ key: `dp${i}`, text: String(x), mark: i === c ? 'now' : i === source ? 'held' : undefined })) },
        {
          kind: 'array',
          id: 'times',
          label: 'Món đó đã được lấy mấy lần',
          indexes: dp.map(() => ''),
          cells: times.map((x, i) => ({ key: `t${i}`, text: String(x), mark: x > 1 ? 'wrong' : x ? 'done' : undefined })),
        },
      ],
    },
    note:
      c === undefined
        ? 'Chưa duyệt ô nào. Kéo thanh để duyệt từng ô.'
        : `${down ? 'Giảm dần' : 'Tăng dần'}: dp[${c}] nhìn về dp[${source}]. ${
            times[source!] ? 'Ô đó vừa được sửa bằng chính món này, nên món bị lấy thêm lần nữa' : 'Ô đó chưa bị món này đụng tới, nên lấy thêm một lần là đúng'
          }.`,
    vars: { [`dp[${CAPACITY}]`]: dp[CAPACITY]!, 'Đáp án đúng': VALUE },
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'Duyệt giảm dần: đúng', values: { way: 'down', step: '3' } },
    { label: 'Duyệt tăng dần: sai', values: { way: 'up' } },
  ],
  sliders: [{ id: 'step', label: 'Đã duyệt mấy ô', stops: [0, 1, 2, 3, 4, 5] }],
  show,
} satisfies DirectViz as DirectViz;
