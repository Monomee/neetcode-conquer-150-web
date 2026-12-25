import { readInts } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

const MOST = 6;

function frames(values: Values): Frame[] {
  const byValue = (a: { x: number }, b: { x: number }) => a.x - b.x;
  const read = (field: string) => readInts(values, field, MOST).map((x, i) => ({ x, key: `${field}${i}` }));
  const needs = read('needs').sort(byValue);
  const cookies = read('cookies').sort(byValue);
  let child = 0;
  const eaten = new Map<number, 'done' | 'out'>();
  const result: Frame[] = [];
  const push = (note: string, line: string, at?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          { kind: 'array', id: 'needs', label: 'needs: mỗi bé cần bánh to cỡ nào', cells: needs.map(({ x, key }, i) => ({ key, text: String(x), mark: i < child ? 'done' : i === child && at !== undefined ? 'now' : undefined })), pointers: line === 'try' ? [{ index: Math.min(child, needs.length - 1), label: 'child' }] : [] },
          { kind: 'array', id: 'cookies', label: 'cookies: cỡ của từng cái bánh', cells: cookies.map(({ x, key }, i) => ({ key, text: String(x), mark: i === at ? 'now' : eaten.get(i) })) },
        ],
      },
      note,
      line,
      vars: { child, ...vars },
    });

  push('Xếp cả hai hàng từ nhỏ tới lớn. Bắt đầu từ bé dễ tính nhất.', 'sort');
  for (let i = 0; i < cookies.length && child < needs.length; i++) {
    const [cookie, need] = [cookies[i]!.x, needs[child]!.x];
    const ok = cookie >= need;
    push(
      ok
        ? `Bánh ${cookie} đủ cho bé cần ${need}. Đây là bánh nhỏ nhất làm được việc đó, nên cho luôn.`
        : `Bánh ${cookie} không đủ cho bé cần ${need}, mà các bé sau còn cần to hơn. Bỏ bánh này.`,
      'try',
      i,
    );
    eaten.set(i, ok ? 'done' : 'out');
    if (ok) child++;
  }
  push(`Có ${child} bé được ăn.`, 'done', undefined, { 'Trả về': child });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'greedy', region: 'cookies' },
  inputs: [
    { id: 'needs', label: 'needs', hint: `Tối đa ${MOST} bé` },
    { id: 'cookies', label: 'cookies', hint: `Tối đa ${MOST} cái bánh` },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { needs: '4, 2, 7, 3', cookies: '3, 1, 5, 2, 4' } },
    { label: 'Ca đặc biệt: bánh nào cũng nhỏ', values: { needs: '5, 6', cookies: '1, 2, 4' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
