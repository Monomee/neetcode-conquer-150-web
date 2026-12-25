import type { ChartRow, DirectViz, Frame, Values } from './core/types';

const SAFE = 100_000_000; // số phép tính an toàn cho một giây
const STOPS = [2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 50, 100, 1000, 10_000, 100_000];
const SAMPLES = 120;

const halvings = (n: number) => Math.ceil(Math.log2(n));

/** `count` là số phép tính thật với n nguyên, `curve` là đường liền để vẽ. */
export const CLASSES: {
  name: string;
  count(n: number): number | bigint;
  curve(x: number): number;
}[] = [
  { name: 'O(1)', count: () => 1, curve: () => 1 },
  { name: 'O(log n)', count: halvings, curve: Math.log2 },
  { name: 'O(n)', count: (n) => n, curve: (x) => x },
  { name: 'O(n log n)', count: (n) => n * halvings(n), curve: (x) => x * Math.log2(x) },
  { name: 'O(n²)', count: (n) => n * n, curve: (x) => x * x },
  { name: 'O(2ⁿ)', count: (n) => 2n ** BigInt(n), curve: (x) => 2 ** x },
];

const readable = (value: number | bigint) => {
  const digits = String(value).length;
  return digits > 13 ? `số có ${digits.toLocaleString('vi')} chữ số` : value.toLocaleString('vi');
};

/** Các điểm từ x = 1, dừng đúng ở đỉnh hình nếu đường vọt ra ngoài. */
function trace(curve: (x: number) => number, xMax: number, yMax: number) {
  const points: [number, number][] = [[1, curve(1)]];
  for (let i = 1; i <= SAMPLES; i++) {
    const x = 1 + ((xMax - 1) * i) / SAMPLES;
    const y = curve(x);
    if (y > yMax) {
      const [beforeX, beforeY] = points.at(-1)!;
      points.push([beforeX + ((x - beforeX) * (yMax - beforeY)) / (y - beforeY), yMax]);
      break;
    }
    points.push([x, y]);
  }
  return points;
}

function explain(n: number) {
  const square = n * n;
  if (n < 4) return `Với n = ${n}, O(2ⁿ) còn tốn ít hơn O(n²): Big-O chỉ nói chuyện khi n lớn.`;
  if (n === 4) return 'Với n = 4, O(n²) và O(2ⁿ) bằng nhau, và từ đây trở đi O(2ⁿ) bỏ xa.';
  if (n < 30) return `Với n = ${n}, cách nào cũng xong trong chớp mắt.`;
  if (square < SAFE)
    return `Với n = ${n.toLocaleString('vi')}, O(2ⁿ) đã quá 100 triệu phép, mức an toàn cho một giây.`;
  if (square === SAFE) return 'Với n = 10.000, O(n²) vừa chạm 100 triệu phép, mức an toàn cho một giây.';
  return `Với n = ${n.toLocaleString('vi')}, O(n²) cũng quá 100 triệu phép, còn O(n log n) vẫn nhẹ nhàng.`;
}

function show(values: Values): Frame {
  const n = Number(values.n);
  const yMax = n * n;
  const row: ChartRow = {
    kind: 'chart',
    id: 'growth',
    label: `Số phép tính, đỉnh hình là ${yMax.toLocaleString('vi')}`,
    xLabel: `n, từ 1 đến ${n.toLocaleString('vi')}`,
    xMax: n,
    yMax,
    curves: CLASSES.map(({ name, count, curve }) => ({
      key: name,
      label: name,
      points: trace(curve, n, yMax),
      mark: count(n) > SAFE ? 'wrong' : undefined,
    })),
  };
  return {
    view: { rows: [row] },
    note: explain(n),
    vars: Object.fromEntries(CLASSES.map(({ name, count }) => [name, readable(count(n))])),
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'n = 10', values: { n: '10' } },
    { label: 'n = 100.000', values: { n: '100000' } },
    { label: 'Ca đặc biệt: n = 3', values: { n: '3' } },
  ],
  sliders: [{ id: 'n', label: 'Kéo để đổi', stops: STOPS }],
  show,
} satisfies DirectViz as DirectViz;
