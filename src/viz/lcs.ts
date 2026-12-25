import { readWord } from './core/input';
import type { DirectViz, Frame, Mark, Values } from './core/types';

const MOST = 6;

function show(values: Values): Frame {
  const s = readWord(values, 's', MOST);
  const t = readWord(values, 't', MOST);
  const dp = Array.from({ length: s.length + 1 }, () => Array<number>(t.length + 1).fill(0));
  s.forEach((a, i) =>
    t.forEach((b, j) => {
      dp[i + 1]![j + 1] = a === b ? dp[i]![j]! + 1 : Math.max(dp[i]![j + 1]!, dp[i + 1]![j]!);
    }),
  );
  const [row = 0, col = 0] = (values.focus ?? '').split('-').map(Number);
  const [fi, fj] = [Math.min(row, s.length), Math.min(col, t.length)];

  // Truy vết từ ô đang chọn về góc trên trái.
  const trace = new Map<string, Mark>();
  let common = '';
  for (let [i, j] = [fi, fj]; i > 0 && j > 0; ) {
    const same = s[i - 1] === t[j - 1];
    trace.set(`${i}-${j}`, same ? 'done' : 'held');
    if (same) {
      common = s[--i]! + common;
      j--;
    } else if (dp[i - 1]![j]! >= dp[i]![j - 1]!) i--;
    else j--;
  }
  const [a, b] = [s[fi - 1], t[fj - 1]];
  const value = dp[fi]![fj]!;
  return {
    view: {
      rows: [
        {
          kind: 'grid',
          id: 'dp',
          label: 'Hàng: s tới đâu. Cột: t tới đâu',
          rowNames: ['""', ...s],
          colNames: ['""', ...t],
          cells: dp.map((line, i) =>
            line.map((x, j) => ({
              key: `d${i}-${j}`,
              text: i > 0 && j > 0 && s[i - 1] === t[j - 1] ? `↖${x}` : String(x),
              mark: i === fi && j === fj ? 'now' : trace.get(`${i}-${j}`),
            })),
          ),
        },
      ],
    },
    note:
      a === undefined || b === undefined
        ? 'Một chuỗi còn rỗng thì không có gì chung: 0.'
        : a === b
          ? `Hai ký tự cuối cùng là "${a}": khớp. Đi chéo lên ô ${dp[fi - 1]![fj - 1]}, cộng thêm 1.`
          : `"${a}" và "${b}" khác nhau: bỏ một trong hai. Trên có ${dp[fi - 1]![fj]}, trái có ${dp[fi]![fj - 1]}, giữ số lớn hơn.`,
    vars: { 'Dài nhất': value, 'Truy vết được': common || 'rỗng' },
  };
}

export default {
  kind: 'direct',
  inputs: [
    { id: 's', label: 's', hint: `Tối đa ${MOST} ký tự` },
    { id: 't', label: 't', hint: `Tối đa ${MOST} ký tự` },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { s: 'banhmi', t: 'bami', focus: '6-4' } },
    { label: 'Ca đặc biệt: không có gì chung', values: { s: 'abc', t: 'xyz', focus: '3-3' } },
  ],
  hover: true,
  pick(values, key) {
    const focus = /^d(\d+-\d+)$/.exec(key)?.[1];
    return focus ? { ...values, focus } : undefined;
  },
  show,
} satisfies DirectViz as DirectViz;
