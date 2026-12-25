import { InputError, readInt } from './core/input';
import type { Frame, Mark, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  if (n < 1 || n > 5) throw new InputError('n', 'n từ 1 đến 5 để hình đọc được.');
  const a = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => r * n + c + 1));
  const result: Frame[] = [];
  let swaps = 0;

  const push = (note: string, line: string, mark: (r: number, c: number) => Mark | undefined) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'grid',
            id: 'a',
            label: 'a',
            cells: a.map((row, r) => row.map((x, c) => ({ key: `a${x}`, text: String(x), mark: mark(r, c) }))),
          },
        ],
      },
      note,
      line,
      vars: { 'Số lần đổi chỗ': swaps },
    });

  push(
    n === 1 ? 'Chỉ có một ô, nằm trên đường chéo, nên không phải đổi gì.' : 'Các ô xanh nằm trên đường chéo r = c. Chúng đứng yên từ đầu tới cuối.',
    'row',
    (r, c) => (r === c ? 'held' : undefined),
  );
  for (let r = 0; r < n; r++) {
    for (let c = r + 1; c < n; c++) {
      const [x, y] = [a[r]![c]!, a[c]![r]!];
      a[r]![c] = y;
      a[c]![r] = x;
      swaps++;
      push(`Đổi ô (${r}, ${c}) với ô (${c}, ${r}): ${x} và ${y} hoán chỗ cho nhau.`, 'swap', (i, j) =>
        (i === r && j === c) || (i === c && j === r) ? 'now' : i === j ? 'held' : undefined,
      );
    }
  }
  if (n > 1) {
    push(`Xong. Chỉ đi nửa trên đường chéo nên mỗi cặp đổi đúng một lần, tổng cộng ${swaps} lần.`, 'row', () => 'done');
  }
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'matrix-inplace', region: 'transpose' },
  inputs: [{ id: 'n', label: 'Cạnh n', hint: 'Từ 1 đến 5' }],
  presets: [
    { label: 'Dữ liệu mẫu: 3 × 3', values: { n: '3' } },
    { label: 'Ca đặc biệt: 1 × 1', values: { n: '1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
