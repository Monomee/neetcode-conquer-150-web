import type { ActionsViz, Frame, GraphNode } from './core/types';

const MAX_PAGES = 6;
const MAX_OPS = 16;
type Page = { key: string; text: string; at: number; prev?: Page; next?: Page };

function play(ops: string[]) {
  let current: Page = { key: 'page0', text: 'A', at: 0 };
  let made = 1;
  const states = [{ current, dropped: [] as Page[], op: '' }];
  for (const op of ops) {
    let dropped: Page[] = [];
    if (op === 'visit') {
      for (let page = current.next; page; page = page.next) dropped.push(page);
      const page: Page = { key: `page${made}`, text: String.fromCharCode(65 + made), at: current.at + 1, prev: current };
      made++;
      current.next = page;
      current = page;
    } else current = (op === 'back' ? current.prev : current.next)!;
    states.push({ current, dropped, op });
  }
  return { states, made, last: current };
}

function frames(ops: string[]): Frame[] {
  // Dựng lại từ đầu cho từng khung, vì mũi tên của các trang đổi theo thời gian.
  return Array.from({ length: ops.length + 1 }, (_, count): Frame => {
    const { states } = play(ops.slice(0, count));
    const { current, dropped, op } = states.at(-1)!;
    let first = current;
    while (first.prev) first = first.prev;
    const row: Page[] = [];
    for (let page: Page | undefined = first; page; page = page.next) row.push(page);
    const nodes: GraphNode[] = [
      ...row.map((page) => ({
        key: page.key,
        text: page.text,
        x: page.at,
        y: 0.3,
        mark: page === current ? ('now' as const) : undefined,
        note: page === current ? 'current' : undefined,
      })),
      ...dropped.map((page) => ({ key: page.key, text: page.text, x: page.at, y: 1.3, mark: 'out' as const })),
    ];
    const edges = [...row, ...dropped].flatMap((page) => {
      const out = dropped.includes(page) ? ('out' as const) : undefined;
      return [
        ...(page.next ? [{ key: `${page.key}/next`, from: page.key, to: page.next.key, shift: -5, mark: out }] : []),
        ...(page.prev ? [{ key: `${page.key}/prev`, from: page.key, to: page.prev.key, shift: -5, mark: out }] : []),
      ];
    });
    const notes: Record<string, string> = {
      '': 'Mở trình duyệt ở trang A. Bấm Visit để sang trang mới.',
      visit: dropped.length
        ? `Visit ${current.text}: next của trang cũ bị gán đè, nên ${dropped.map(({ text }) => text).join(', ')} rơi khỏi lịch sử.`
        : `Visit ${current.text}: nối trang mới vào sau trang đang xem, rồi bước tới đó.`,
      back: `Back: đi theo mũi tên prev, về trang ${current.text}. Các trang phía trước vẫn còn.`,
      forward: `Forward: đi theo mũi tên next, tới trang ${current.text}.`,
    };
    return {
      view: { rows: [{ kind: 'graph', id: 'pages', label: 'Lịch sử trang', columns: MAX_PAGES, rows: 1.9, nodes, edges }] },
      note: notes[op]!,
      line: op || undefined,
      vars: { 'Đang xem': current.text },
    };
  });
}

export default {
  kind: 'actions',
  sample: { file: 'doubly-linked-lists', region: 'browser' },
  actions: [
    { id: 'visit', label: 'Visit' },
    { id: 'back', label: 'Back' },
    { id: 'forward', label: 'Forward' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu', ops: ['visit', 'visit', 'back', 'forward'] },
    { label: 'Ca đặc biệt: lùi rồi sang trang mới', ops: ['visit', 'visit', 'visit', 'back', 'back', 'visit'] },
  ],
  blocked(ops, id) {
    const { last } = play(ops);
    if (id === 'back' && !last.prev) return 'Đang ở trang đầu tiên: prev là null nên Back không làm gì.';
    if (id === 'forward' && !last.next) return 'Không có trang nào phía trước: next là null nên Forward không làm gì.';
    if (id === 'visit' && last.at === MAX_PAGES - 1) return `Hình chỉ vẽ tới ${MAX_PAGES} trang. Bấm Back để lùi lại.`;
    return ops.length >= MAX_OPS ? `Đã đủ ${MAX_OPS} thao tác. Bấm về đầu để làm lại.` : undefined;
  },
  frames,
} satisfies ActionsViz as ActionsViz;
