import { InputError, readInt } from './core/input';
import type { ArrayRow, Cell, Frame, StepsViz, Values } from './core/types';

type Project = { key: string; capital: number; profit: number };

function readProjects(values: Values): Project[] {
  const parts = (values.projects ?? '').split(/[\s,]+/).filter(Boolean);
  if (parts.length > 5) throw new InputError('projects', 'Nhập tối đa 5 dự án để hình đọc được.');
  return parts.map((part, i) => {
    const [, capital, profit] = /^(\d{1,2})\/(\d{1,2})$/.exec(part) ?? [];
    if (capital === undefined) throw new InputError('projects', `"${part}" chưa đúng dạng vốn/lãi. Ví dụ đúng: 0/1.`);
    return { key: `project${i}`, capital: Number(capital), profit: Number(profit) };
  });
}

function frames(values: Values): Frame[] {
  const projects = readProjects(values);
  let k = readInt(values, 'k');
  let w = readInt(values, 'w');
  if (k < 0) throw new InputError('k', 'k không được âm.');
  if (w < 0) throw new InputError('w', 'Vốn không được âm.');
  // Hình chỉ quan tâm thứ tự lấy ra, nên vẽ mỗi heap như một hàng đã xếp, đỉnh ở bên trái.
  let locked = [...projects].sort((a, b) => a.capital - b.capital);
  const open: Project[] = [];
  const result: Frame[] = [];
  let taken: Project | undefined;

  const cell = ({ key, capital, profit }: Project, first: boolean): Cell => ({ key, text: `${capital}/${profit}`, mark: first ? 'now' : 'held' });
  const row = (id: string, label: string, items: Project[]): ArrayRow => ({
    kind: 'array',
    id,
    label,
    indexes: projects.map((_, i) => (i === 0 ? 'đỉnh' : '')),
    cells: projects.map((_, i) => (items[i] ? cell(items[i], i === 0) : null)),
  });
  const push = (note: string, line: string, vars: Frame['vars'] = {}) =>
    result.push({
      view: {
        rows: [
          row('locked', 'locked: chưa đủ vốn, vốn ít ở đỉnh', locked),
          row('open', 'open: làm được, lãi nhiều ở đỉnh', open),
          {
            kind: 'array',
            id: 'taken',
            label: 'Dự án vừa làm',
            indexes: [''],
            cells: [taken ? { ...cell(taken, true), mark: 'done' } : null],
          },
        ],
      },
      note,
      line,
      vars: { w, 'Còn được làm': k, ...vars },
    });

  push(projects.length ? 'Mỗi ô ghi vốn/lãi. Lúc đầu mọi dự án nằm ở locked.' : 'Không có dự án nào.', 'start');
  while (k > 0) {
    const ready = locked.filter(({ capital }) => capital <= w);
    taken = undefined;
    if (ready.length) {
      locked = locked.filter(({ capital }) => capital > w);
      open.push(...ready);
      open.sort((a, b) => b.profit - a.profit);
      push(`Vốn đang là ${w}: mở khóa ${ready.length} dự án cần không quá ${w}. Chúng rơi sang open.`, 'unlock');
    }
    const best = open.shift();
    if (!best) {
      push('Không có dự án nào đủ vốn để làm. Dừng sớm.', 'stuck');
      break;
    }
    taken = best;
    w += best.profit;
    k--;
    push(`Trong các dự án làm được, chọn lãi nhiều nhất: ${best.profit}. Vốn thành ${w}.`, 'take');
  }
  push(`Vốn cuối cùng là ${w}.`, 'done', { 'Trả về': w });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'two-heaps', region: 'ipo' },
  inputs: [
    { id: 'projects', label: 'Dự án, dạng vốn/lãi', hint: 'Tối đa 5 dự án' },
    { id: 'k', label: 'k', hint: 'Làm nhiều nhất mấy dự án' },
    { id: 'w', label: 'w', hint: 'Vốn ban đầu' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', values: { projects: '0/1, 1/2, 1/3, 4/6, 9/9', k: '3', w: '0' } },
    { label: 'Ca đặc biệt: không đủ vốn', values: { projects: '5/9, 7/8', k: '2', w: '1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
