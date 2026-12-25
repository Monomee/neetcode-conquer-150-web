export type Entry = {
  status: 'solved' | 'hint';
  date: string; // YYYY-MM-DD, giờ địa phương
  passed?: number; // bài 'hint' đã ôn đạt bao nhiêu mốc liên tiếp
};
/** Khóa là id bài tập, hoặc `lessonKey(id)` cho bài học (đã học xong thì là 'solved'). */
export type Progress = Record<string, Entry>;

// Có tiền tố vì vài bài học trùng id với bài tập, ví dụ "subsets".
export const lessonKey = (id: string) => `hoc/${id}`;

// Trang GitHub Pages của cùng tài khoản dùng chung localStorage nên khóa cần tiền tố.
const KEY = 'neetcode150:tien-do';
const CHANGED = 'progress-changed';

// Số ngày chờ tới lần ôn kế tiếp. Bài 'hint' qua hết các mốc này thì thành 'solved'.
const HINT_DAYS = [3, 7, 21];
const SOLVED_DAYS = 30;

export const today = () => new Date().toLocaleDateString('sv-SE');

/** Ngày cần ôn lại, dạng YYYY-MM-DD. */
export function dueDate({ status, date, passed = 0 }: Entry): string {
  const days = status === 'solved' ? SOLVED_DAYS : HINT_DAYS[passed]!;
  return new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);
}

export const isDue = (entry: Entry, now: string) => dueDate(entry) <= now;

/** Kết quả một lần ôn: đạt thì sang mốc kế tiếp, phải xem gợi ý thì về mốc đầu. */
export function review(entry: Entry, result: Entry['status'], now: string): Entry {
  if (result === 'hint') return { status: 'hint', date: now };
  const passed = (entry.passed ?? 0) + 1;
  return entry.status === 'solved' || passed === HINT_DAYS.length
    ? { status: 'solved', date: now }
    : { status: 'hint', date: now, passed };
}

/** Bài chưa làm đầu tiên. Bài tùy chọn (Hard, ngày nhẹ) đã bị bỏ lại phía sau thì để đến cuối. */
export function nextItem<T extends { id: string; optional: boolean }>(
  items: T[],
  progress: Progress,
): T | undefined {
  const lastMain = items.findLastIndex((item) => !item.optional && progress[item.id]);
  const todo = (item: T) => !progress[item.id];
  return items.find((item, i) => todo(item) && !(item.optional && i < lastMain)) ?? items.find(todo);
}

export const serialize = (progress: Progress) =>
  JSON.stringify({ version: 1, problems: progress }, null, 2);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isDate = (value: unknown) =>
  typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(value).toISOString().startsWith(value);

const isEntry = (value: unknown): value is Entry =>
  isRecord(value) &&
  (value.status === 'solved' || value.status === 'hint') &&
  isDate(value.date) &&
  (value.passed === undefined || HINT_DAYS.some((_, i) => i === value.passed));

export function parse(text: string): Progress {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    // rơi xuống lỗi chung bên dưới
  }
  if (
    !isRecord(data) ||
    data.version !== 1 ||
    !isRecord(data.problems) ||
    !Object.values(data.problems).every(isEntry)
  ) {
    throw new Error('Không đọc được file này. Hãy chọn file JSON đã xuất từ trang này.');
  }
  return data.problems as Progress;
}

export function merge(current: Progress, incoming: Progress): Progress {
  const result = { ...current };
  for (const [id, entry] of Object.entries(incoming)) {
    const old = result[id];
    if (!old || entry.date >= old.date) result[id] = entry;
  }
  return result;
}

export function load(): Progress {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
    return raw === null ? {} : parse(raw);
  } catch {
    // Giữ lại bản hỏng, vì lần lưu kế tiếp sẽ ghi đè lên nó.
    try {
      if (raw !== null) localStorage.setItem(`${KEY}:hong`, raw);
    } catch {
      // Trình duyệt chặn bộ nhớ: không còn gì để cứu.
    }
    return {};
  }
}

/** Trả về false khi trình duyệt không cho lưu. */
export function save(progress: Progress): boolean {
  try {
    localStorage.setItem(KEY, serialize(progress));
  } catch {
    return false;
  }
  globalThis.document?.dispatchEvent(new Event(CHANGED));
  return true;
}

/** Vẽ ngay, rồi vẽ lại khi tiến độ đổi ở trang này, ở tab khác, hoặc khi bấm nút quay lại. */
export function onProgress(render: (progress: Progress) => void) {
  const update = () => render(load());
  update();
  document.addEventListener(CHANGED, update);
  addEventListener('storage', update);
  addEventListener('pageshow', (event) => event.persisted && update());
}
