export type Entry = { status: 'solved' | 'hint'; date: string }; // date: YYYY-MM-DD, giờ địa phương
/** Khóa là id bài tập, hoặc `lessonKey(id)` cho bài học (đã học xong thì là 'solved'). */
export type Progress = Record<string, Entry>;

// Có tiền tố vì vài bài học trùng id với bài tập, ví dụ "subsets".
export const lessonKey = (id: string) => `hoc/${id}`;

// Trang GitHub Pages của cùng tài khoản dùng chung localStorage nên khóa cần tiền tố.
const KEY = 'neetcode150:tien-do';
const CHANGED = 'progress-changed';

// ponytail: chỉ có mốc ôn đầu tiên, thêm mốc 7 và 21 ngày khi làm trang ôn tập (giai đoạn 7)
const REVIEW_AFTER = { hint: 3, solved: 30 };

export const today = () => new Date().toLocaleDateString('sv-SE');

export const isDue = ({ status, date }: Entry, now: string) =>
  (Date.parse(now) - Date.parse(date)) / 86_400_000 >= REVIEW_AFTER[status];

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
  isRecord(value) && (value.status === 'solved' || value.status === 'hint') && isDate(value.date);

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
