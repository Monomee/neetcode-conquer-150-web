import { InputError, readInt } from './core/input';
import { linkKey, networkRow, readLinks } from './core/network';
import type { Link } from './core/network';
import type { Frame, StepsViz, Values } from './core/types';

const MOST = 6;

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  if (n < 1 || n > MOST) throw new InputError('n', `n nằm trong khoảng 1 đến ${MOST}.`);
  const trust = readLinks(values, 'trust', { directed: true });
  const names = Array.from({ length: n }, (_, i) => String(i + 1));
  if (trust.some(({ from, to }) => !names.includes(from) || !names.includes(to))) {
    throw new InputError('trust', `Người đánh số từ 1 đến ${n}.`);
  }
  const score = Array<number>(n + 1).fill(0);
  const counted = new Set<string>();
  const result: Frame[] = [];

  const push = (note: string, line: string, now?: Link, judge?: number, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          networkRow(names, trust, {
            id: 'graph',
            label: 'a → b nghĩa là a tin b',
            directed: true,
            mark: (name) => (Number(name) === judge ? 'done' : name === now?.from || name === now?.to ? 'now' : undefined),
            edge: (link) => (link === now ? 'now' : counted.has(linkKey(link)) ? 'held' : undefined),
          }),
          {
            kind: 'array',
            id: 'score',
            label: 'score: được tin thì +1, tin ai thì -1',
            cells: score.map((value, i) =>
              i === 0
                ? { key: 's0', text: '', mark: 'out' }
                : { key: `s${i}`, text: String(value), mark: i === judge ? 'done' : [now?.from, now?.to].includes(String(i)) ? 'now' : undefined },
            ),
          },
        ],
      },
      note,
      line,
      vars,
    });

  push('Mỗi người một điểm, bắt đầu từ 0. Ô 0 bỏ trống vì người đánh số từ 1.', 'start');
  for (const link of trust) {
    score[Number(link.from)]!--;
    score[Number(link.to)]!++;
    push(`${link.from} tin ${link.to}: ${link.from} mất một điểm, ${link.to} được một điểm.`, 'count', link);
    counted.add(linkKey(link));
  }
  const judge = score.findIndex((value, person) => person > 0 && value === n - 1);
  if (judge > 0) {
    push(`Người ${judge} được đúng ${n - 1} điểm: mọi người khác đều tin, mà không tin ai.`, 'found', undefined, judge, { 'Trả về': judge });
  } else push(`Không ai có ${n - 1} điểm, nên không có người như vậy.`, 'none', undefined, undefined, { 'Trả về': -1 });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'intro-to-graphs', region: 'judge' },
  inputs: [
    { id: 'trust', label: 'Ai tin ai, dạng a-b', hint: 'Tối đa 10 cặp' },
    { id: 'n', label: 'n', hint: `Số người, từ 1 đến ${MOST}` },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { trust: '1-3, 1-4, 2-3, 2-4, 4-3', n: '4' } },
    { label: 'Ca đặc biệt: người đó lại tin người khác', values: { trust: '1-3, 2-3, 3-1', n: '3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
