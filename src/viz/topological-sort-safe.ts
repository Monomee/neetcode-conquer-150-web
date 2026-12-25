import { MAX_VERTICES, networkRow, neighborsOf, numbered, readLinks } from './core/network';
import type { Frame, Mark, StepsViz, Values } from './core/types';

const STATES = ['chưa thăm', 'đang thăm', 'an toàn'];

function frames(values: Values): Frame[] {
  const links = readLinks(values, 'links', { directed: true });
  const names = numbered(links, 'links');
  const state = names.map(() => 0);
  const stack: string[] = [];
  const result: Frame[] = [];

  const push = (note: string, line: string, now?: string, vars: Frame['vars'] = {}) => {
    const mark = (name: string): Mark | undefined => {
      const at = state[Number(name)];
      return name === now ? 'now' : at === 2 ? 'done' : stack.includes(name) ? 'held' : at === 1 ? 'wrong' : undefined;
    };
    result.push({
      view: {
        rows: [
          networkRow(names, links, { id: 'graph', label: 'Đồ thị có hướng', directed: true, mark }),
          { kind: 'array', id: 'state', label: 'state: 0 chưa thăm, 1 đang thăm, 2 an toàn', cells: state.map((x, i) => ({ key: `s${i}`, text: String(x), mark: mark(String(i)) })) },
        ],
      },
      note,
      line,
      vars: { 'Call stack': stack.join(' → ') || 'rỗng', ...vars },
    });
  };

  const isSafe = (node: string): boolean => {
    const at = state[Number(node)]!;
    if (at) {
      const why = at === 2 ? 'Không cần thăm lại.' : stack.includes(node) ? 'Nó còn trong call stack: ta vừa đi thành vòng.' : 'Lần trước đã kẹt ở đây: từ nó sẽ rơi vào vòng.';
      push(`Gặp ${node}, đã ghi là ${STATES[at]}. ${why}`, 'known', node);
      return at === 2;
    }
    state[Number(node)] = 1;
    stack.push(node);
    push(`Vào ${node}: ghi 1, đang thăm.`, 'enter', node);
    for (const next of neighborsOf(node, links, true)) {
      if (isSafe(next)) continue;
      stack.pop();
      push(`${next} không an toàn nên ${node} cũng không. Để nguyên số 1.`, 'stuck', node);
      return false;
    }
    state[Number(node)] = 2;
    stack.pop();
    push(`Mọi lối ra khỏi ${node} đều an toàn: ghi 2.`, 'safe', node);
    return true;
  };

  const safe = names.filter(isSafe);
  push('Đã hỏi đủ mọi đỉnh. Đỉnh nào ghi 2 là an toàn.', 'done', undefined, { 'Trả về': safe.join(', ') || 'không có' });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'topological-sort', region: 'safe' },
  inputs: [{ id: 'links', label: 'Các mũi tên', hint: `Tối đa 10 mũi tên, đỉnh từ 0 đến ${MAX_VERTICES - 1}` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { links: '0-1, 1-2, 2-1, 0-3, 3-4, 4-5, 3-5' } },
    { label: 'Ca đặc biệt: hai đường gặp nhau, không có vòng', values: { links: '0-1, 0-2, 1-3, 2-3' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
