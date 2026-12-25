import { InputError, readInt } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  if (n < 0) throw new InputError('n', 'n không được âm, vì số âm không có căn bậc hai.');
  const result: Frame[] = [];
  let l = 1;
  let r = n + 1;
  let checks = 0;

  const push = (note: string, line: string, guess?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: { rows: [{ kind: 'line', id: 'line', label: `x × x có lớn hơn ${n} không?`, min: 1, max: n + 1, l, r, guess }] },
      note,
      line,
      vars: { l, r, 'Số lần kiểm tra': checks, ...vars },
    });

  push(`Tìm số nhỏ nhất có bình phương lớn hơn ${n}. Nó nằm trong [1, ${r}], vì ${r} × ${r} chắc chắn lớn hơn ${n}.`, 'init');
  while (l < r) {
    const mid = l + Math.floor((r - l) / 2);
    checks++;
    const big = mid * mid > n;
    if (big) r = mid;
    else l = mid + 1;
    push(
      big
        ? `${mid} × ${mid} = ${mid * mid}, lớn hơn ${n}. Các số sau ${mid} cũng vậy, nên giữ ${mid} và bỏ phần bên phải.`
        : `${mid} × ${mid} = ${mid * mid}, không lớn hơn ${n}. Bỏ ${mid} và mọi số nhỏ hơn nó.`,
      big ? 'yes' : 'no',
      mid,
    );
  }
  push(`Số nhỏ nhất vượt quá là ${l}. Lùi lại một, được ${l - 1}: số lớn nhất có bình phương không quá ${n}.`, 'done', undefined, {
    'Trả về': l - 1,
  });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'search-range', region: 'sqrt' },
  inputs: [{ id: 'n', label: 'n', hint: 'Từ 0 đến 99' }],
  presets: [
    { label: 'Dữ liệu mẫu: n = 40', values: { n: '40' } },
    { label: 'Ca đặc biệt: n = 0', values: { n: '0' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
