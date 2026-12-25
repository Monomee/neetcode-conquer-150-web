import { InputError, readWord } from './core/input';
import type { Cell, DirectViz, Frame, Values } from './core/types';

const MOST = 7;

function show(values: Values): Frame {
  const s = readWord(values, 's', MOST);
  if (!s.length) throw new InputError('s', 'Nhập ít nhất một ký tự.');
  const center = Math.min(Number(values.center), 2 * s.length - 2);
  const odd = center % 2 === 0;
  let [l, r] = [Math.floor(center / 2), Math.ceil(center / 2)];
  const start = l;
  const matched = new Set<string>();
  while (l >= 0 && r < s.length && s[l] === s[r]) {
    matched.add(`${l}-${r}`);
    l--;
    r++;
  }
  const stopped = l >= 0 && r < s.length ? `${l}-${r}` : '';
  const text = s.slice(l + 1, r).join('');
  return {
    view: {
      rows: [
        {
          kind: 'array',
          id: 's',
          label: odd ? `Tâm là ký tự ở ô ${start}` : `Tâm ở giữa ô ${start} và ô ${start + 1}`,
          cells: s.map((char, i) => ({
            key: `c${i}`,
            text: char,
            mark: i > l && i < r ? (odd && i === start ? 'now' : 'done') : stopped && (i === l || i === r) ? 'wrong' : undefined,
          })),
          pointers: [
            { index: l + 1, label: 'đầu' },
            { index: r - 1, label: 'cuối' },
          ].filter(() => matched.size),
        },
        {
          kind: 'grid',
          id: 'dp',
          label: 'Hàng l, cột r: đoạn từ l tới r đối xứng không',
          cells: s.map((_, i) =>
            s.map((_, j): Cell => {
              const key = `${i}-${j}`;
              if (i > j) return { key: `d${key}`, text: '', mark: 'out' };
              if (matched.has(key)) return { key: `d${key}`, text: 'có', mark: 'done' };
              return { key: `d${key}`, text: key === stopped ? 'khác' : '', mark: key === stopped ? 'wrong' : undefined };
            }),
          ),
        },
      ],
    },
    note: !matched.size
      ? `Hai ký tự ${s[l]} và ${s[r]} đã khác nhau, nên tâm này không nở được nấc nào.`
      : stopped
        ? `Nở tới khi ${s[l]} khác ${s[r]} thì dừng. Trong bảng, mỗi nấc nở là một bước chéo lên góc phải.`
        : 'Nở tới khi đụng mép chuỗi. Trong bảng, mỗi nấc nở là một bước chéo lên góc phải.',
    vars: { 'Đoạn đối xứng': text || 'rỗng', 'Độ dài': text.length },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 's', label: 'Chuỗi', hint: `Từ 1 đến ${MOST} ký tự` }],
  presets: [
    { label: 'Tâm là một ký tự', values: { s: 'xlevelo', center: '6' } },
    { label: 'Tâm ở giữa hai ký tự', values: { s: 'cabbae', center: '5' } },
    { label: 'Ca đặc biệt: toàn chữ giống nhau', values: { s: 'aaaaa', center: '3' } },
  ],
  sliders: [{ id: 'center', label: 'Tâm thứ', stops: Array.from({ length: 2 * MOST - 1 }, (_, i) => i) }],
  pick(values, key) {
    const at = /^c(\d+)$/.exec(key)?.[1];
    return at === undefined ? undefined : { ...values, center: String(2 * Number(at)) };
  },
  show,
} satisfies DirectViz as DirectViz;
