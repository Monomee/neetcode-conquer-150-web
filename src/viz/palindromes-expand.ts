import { InputError, readInt, readWord } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

const MOST = 8;

function frames(values: Values): Frame[] {
  const s = readWord(values, 's', MOST);
  let l = readInt(values, 'l');
  let r = readInt(values, 'r');
  if (l < 0 || l >= s.length) throw new InputError('l', 'l phải là một chỉ số trong chuỗi.');
  if ((r !== l && r !== l + 1) || r >= s.length) throw new InputError('r', 'r bằng l, hoặc bằng l + 1, và còn trong chuỗi.');
  const result: Frame[] = [];
  const push = (note: string, line: string, vars: Frame['vars'] = {}, bad = false) =>
    result.push({
      view: {
        rows: [
          {
            kind: 'array',
            id: 's',
            label: 's',
            cells: s.map((char, i) => ({ key: `c${i}`, text: char, mark: i === l || i === r ? (bad ? 'wrong' : 'now') : i > l && i < r ? 'done' : undefined })),
            pointers: [
              { index: l, label: 'l' },
              { index: r, label: 'r' },
            ].filter(({ index }) => index >= 0 && index < s.length),
          },
        ],
      },
      note,
      line,
      vars: { l, r, ...vars },
    });

  while (l >= 0 && r < s.length && s[l] === s[r]) {
    push(l === r ? `Một ký tự ${s[l]} thì luôn đối xứng.` : `s[${l}] và s[${r}] đều là ${s[l]}: khớp.`, 'match');
    l--;
    r++;
    push('Nở thêm một nấc sang hai bên.', 'grow');
  }
  const inside = l >= 0 && r < s.length;
  push(inside ? `${s[l]} khác ${s[r]}: dừng.` : 'Đã ra ngoài mép chuỗi: dừng.', 'match', {}, inside);
  const length = r - l - 1;
  push(`Đoạn khớp nằm giữa l và r, không tính hai mép: ${r} - ${l < 0 ? `(${l})` : l} - 1 = ${length}.`, 'done', { 'Trả về': length }, inside);
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'palindromes', region: 'expand' },
  inputs: [
    { id: 's', label: 's', hint: `Tối đa ${MOST} ký tự` },
    { id: 'l', label: 'l', hint: 'Mép trái ban đầu' },
    { id: 'r', label: 'r', hint: 'Bằng l, hoặc l + 1' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { s: 'xabbay', l: '2', r: '3' } },
    { label: 'Ca đặc biệt: đụng mép chuỗi', values: { s: 'level', l: '2', r: '2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
