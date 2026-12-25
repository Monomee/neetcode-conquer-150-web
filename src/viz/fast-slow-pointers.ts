import { InputError, readInt } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  const loop = readInt(values, 'loop');
  if (n < 1 || n > 7) throw new InputError('n', 'Số nút từ 1 đến 7.');
  if (loop < -1 || loop >= n) throw new InputError('loop', `loop từ 0 đến ${n - 1}, hoặc -1 nếu không có vòng.`);
  const next = (i: number) => (i < n - 1 ? i + 1 : loop); // -1 là null
  const size = n - loop;
  const result: Frame[] = [];

  const push = (note: string, line: string, slow: number, fast: number, extra: Frame['vars'] = {}) => {
    const met = slow === fast && line === 'move';
    result.push({
      view: {
        rows: [
          {
            kind: 'graph',
            id: 'list',
            label: loop < 0 ? 'Danh sách không có vòng' : `Nút cuối trỏ về nút ${loop}`,
            columns: n + (loop < 0 ? 1 : 0),
            rows: 1.8,
            nodes: [
              ...Array.from({ length: n }, (_, i) => ({
                key: `node${i}`,
                text: String(i),
                x: i,
                y: 0.5,
                mark: met && i === slow ? ('done' as const) : i === fast ? ('now' as const) : i === slow ? ('held' as const) : undefined,
                note: slow === fast && i === slow ? 'chậm, nhanh' : i === slow ? 'chậm' : i === fast ? 'nhanh' : undefined,
              })),
              ...(loop < 0
                ? [{ key: 'null', text: 'null', x: n, y: 0.5, plain: true, note: fast === -1 ? 'nhanh' : undefined }]
                : []),
            ],
            edges: Array.from({ length: n }, (_, i) => ({
              key: `edge${i}`,
              from: `node${i}`,
              to: next(i) < 0 ? 'null' : `node${next(i)}`,
              arc: i === n - 1 && loop >= 0 ? 0.9 : undefined,
            })),
          },
        ],
      },
      note,
      line,
      vars: { 'Số bước': result.length, ...extra },
    });
  };

  let slow = 0;
  let fast = 0;
  /** Nhanh còn cách chậm bao nhiêu nút, tính theo chiều chạy trong vòng. */
  const gap = () => (((slow - fast) % size) + size) % size;
  const inLoop = () => loop >= 0 && slow >= loop && fast >= loop;

  push('Hai con vật cùng xuất phát ở nút 0. Mỗi bước, con chậm đi 1 nút, con nhanh đi 2 nút.', 'init', slow, fast);
  while (fast >= 0 && next(fast) >= 0) {
    const before = inLoop() ? gap() : undefined;
    slow = next(slow);
    fast = next(next(fast));
    if (slow === fast) {
      const about = before === undefined ? '' : ` Trước bước này khoảng cách là ${before || size}, giảm 1 thành ${before === 1 ? 0 : (before || size) - 1}.`;
      push(`Gặp nhau ở nút ${slow}.${about} Danh sách này có vòng.`, 'move', slow, fast, { 'Khoảng cách': 0 });
      return result;
    }
    if (inLoop()) {
      push(
        before === undefined
          ? `Cả hai đã ở trong vòng. Nhanh đang ở sau chậm ${gap()} nút, và sẽ đuổi theo.`
          : `Nhanh đi 2, chậm đi 1, nên khoảng cách giảm đúng 1, còn ${gap()}.`,
        'move',
        slow,
        fast,
        { 'Khoảng cách': gap() },
      );
    } else {
      push(
        fast < 0
          ? 'Nhanh đã ra tới null.'
          : loop >= 0 && fast >= loop
            ? 'Nhanh đã vào vòng và chạy quanh trong đó. Chậm còn ở ngoài.'
            : 'Nhanh chạy trước, chậm theo sau.',
        'move',
        slow,
        fast,
      );
    }
  }
  push(
    `Phía trước nhanh là null: danh sách có điểm cuối, không có vòng. Nhanh tới cuối thì chậm mới đi được nửa đường, tới nút ${slow}.`,
    'done',
    slow,
    fast,
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'fast-slow-pointers', region: 'middle' },
  inputs: [
    { id: 'n', label: 'Số nút', hint: 'Từ 1 đến 7' },
    { id: 'loop', label: 'Nút cuối trỏ về', hint: '-1 là không có vòng' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu: có vòng', values: { n: '7', loop: '2' } },
    { label: 'Tắt vòng', values: { n: '7', loop: '-1' } },
    { label: 'Ca đặc biệt: nút tự trỏ vào mình', values: { n: '3', loop: '2' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
