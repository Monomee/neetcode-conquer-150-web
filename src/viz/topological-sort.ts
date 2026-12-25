import { InputError } from './core/input';
import { MAX_VERTICES, networkRow, readLinks, vertexKey } from './core/network';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const links = readLinks(values, 'links', { directed: true });
  const names = [...new Set(links.flatMap(({ from, to }) => [from, to]))];
  if (!names.length) throw new InputError('links', 'Nhập ít nhất một cặp việc.');
  if (names.length > MAX_VERTICES) throw new InputError('links', `Tối đa ${MAX_VERTICES} việc để hình đọc được.`);
  const blockers = new Map(names.map((name) => [name, links.filter(({ to }) => to === name).length]));
  const ready = names.filter((name) => !blockers.get(name));
  const order: string[] = [];
  const result: Frame[] = [];

  const push = (note: string, now?: string) => {
    const stuck = !ready.length && order.length < names.length;
    result.push({
      view: {
        rows: [
          networkRow(names, links.filter(({ from }) => !order.includes(from)), {
            id: 'graph',
            label: 'Số nhỏ: còn mấy việc phải xong trước nó',
            directed: true,
            mark: (name) => (name === now ? 'now' : order.includes(name) ? 'done' : ready.includes(name) ? 'held' : stuck ? 'wrong' : undefined),
            badge: (name) => (order.includes(name) ? undefined : String(blockers.get(name))),
            edge: () => (stuck ? 'wrong' : undefined),
          }),
          {
            kind: 'array',
            id: 'order',
            label: 'Thứ tự làm',
            cells: names.map((_, i) => {
              const name = order[i];
              return name ? { key: `order-${name}`, text: name, mark: name === now ? 'now' : 'done', from: vertexKey(name) } : null;
            }),
          },
        ],
      },
      note,
      vars: { 'Sẵn sàng': ready.join(', ') || 'không có', 'Thứ tự': order.join(', ') || 'chưa có' },
    });
  };

  push(ready.length ? `${ready.join(', ')} có số 0: không phải chờ ai, làm được ngay.` : 'Không việc nào có số 0, nên không có chỗ để bắt đầu.');
  while (ready.length) {
    const now = ready.shift()!;
    order.push(now);
    const freed: string[] = [];
    const out = links.filter(({ from }) => from === now);
    for (const { to } of out) {
      blockers.set(to, blockers.get(to)! - 1);
      if (!blockers.get(to)) freed.push(to);
    }
    ready.push(...freed);
    push(
      `Làm ${now}. ${out.length ? `Xóa ${out.length} mũi tên đi ra từ nó${freed.length ? `, giờ ${freed.join(', ')} không còn phải chờ` : ''}.` : 'Không có việc nào chờ nó.'}`,
      now,
    );
  }
  push(
    order.length === names.length
      ? `Lấy ra đủ ${names.length} việc, việc nào cũng đứng sau mọi việc phải xong trước nó.`
      : `Kẹt: mới lấy ra ${order.length} trên ${names.length} việc. Các việc còn lại chờ lẫn nhau, tức là có vòng.`,
  );
  return result;
}

export default {
  kind: 'steps',
  inputs: [{ id: 'links', label: 'Trước-sau', hint: `Tối đa ${MAX_VERTICES} việc, mỗi tên tối đa 4 chữ` }],
  presets: [
    { label: 'Mặc đồ buổi sáng', values: { links: 'quần-giày, tất-giày, áo-vest, quần-nịt, nịt-vest' } },
    { label: 'Ca đặc biệt: có vòng', values: { links: 'a-b, b-c, c-d, d-b, a-e' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
