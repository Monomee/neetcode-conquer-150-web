import { InputError, readWords } from './core/input';
import type { Cell, Frame, Mark, StepsViz, Values } from './core/types';

const START = 4;
const MAX_KEYS = 5;
const MAX_LENGTH = 3;

/** Giống hệt MyHashMap.Hash trong bản C#, kể cả khi int bị tràn. */
export function hash(key: string) {
  let result = 0;
  for (let i = 0; i < key.length; i++) result = (Math.imul(result, 31) + key.charCodeAt(i)) | 0;
  return result & 0x7fffffff;
}

type Entry = { key: string; value: number };

function frames(values: Values): Frame[] {
  const keys = readWords(values, 'keys', MAX_KEYS, MAX_LENGTH);
  const asked = readWords(values, 'find', 1, MAX_LENGTH);
  if (asked.length !== 1) throw new InputError('find', 'Nhập đúng một khóa để tra.');
  const find = asked[0]!;

  const result: Frame[] = [];
  let buckets: Entry[][] = Array.from({ length: START }, () => []);
  let waiting: Entry[] | undefined; // các khóa cũ chưa được xếp lại khi giãn bảng
  let count = 0;
  let compared = 0;
  const indexOf = (key: string) => hash(key) % buckets.length;

  type Focus = { at?: number; entry?: string; mark?: Mark; incoming?: Cell; hashed?: string };
  const push = (note: string, line?: string, { at, entry, mark = 'now', incoming, hashed }: Focus = {}) => {
    const cells = (chain: Entry[]): Cell[] =>
      chain.map(({ key, value }) => ({
        key: `entry-${key}`,
        text: `${key}=${value}`,
        mark: key === entry ? mark : undefined,
      }));
    result.push({
      view: {
        rows: [
          {
            kind: 'buckets',
            id: 'map',
            label: `buckets (${buckets.length} ngăn)`,
            incoming,
            buckets: [
              ...buckets.map((chain, i) => ({
                name: String(i),
                mark: i === at ? ('now' as const) : undefined,
                chain: cells(chain),
              })),
              ...(waiting ? [{ name: 'cũ', chain: cells(waiting) }] : []),
            ],
          },
        ],
      },
      note,
      line,
      vars: {
        ...(hashed === undefined
          ? {}
          : { 'Hàm băm': hash(hashed), 'Chọn ngăn': `${hash(hashed)} % ${buckets.length} = ${indexOf(hashed)}` }),
        'Số lần so khóa': compared,
        'Số khóa': count,
      },
    });
  };

  /** Đi dọc chuỗi trong ngăn để tìm khóa, trả về vị trí hoặc -1. */
  const walk = (key: string, line: string, incoming: Cell) => {
    const at = indexOf(key);
    for (const [i, entry] of buckets[at]!.entries()) {
      compared++;
      if (entry.key === key) return i;
      push(`Ngăn ${at} đang có "${entry.key}", không phải "${key}": xem khóa kế tiếp trong chuỗi.`, line, {
        at,
        entry: entry.key,
        incoming,
        hashed: key,
      });
    }
    return -1;
  };

  const grow = () => {
    const old = buckets;
    buckets = Array.from({ length: old.length * 2 }, () => []);
    waiting = old.flat();
    push(
      `Đã có ${count} khóa mà chỉ ${old.length} ngăn, các chuỗi sẽ dài dần. Cấp ${buckets.length} ngăn mới.`,
      'grow-alloc',
    );
    while (waiting.length > 0) {
      const entry = waiting.shift()!;
      const from = hash(entry.key) % old.length;
      const at = indexOf(entry.key);
      buckets[at]!.push(entry);
      push(
        from === at
          ? `"${entry.key}" chia cho ${buckets.length} vẫn dư ${at}: ở lại ngăn ${at}.`
          : `"${entry.key}" chia cho ${old.length} dư ${from}, nhưng chia cho ${buckets.length} dư ${at}: chuyển sang ngăn ${at}.`,
        'grow-move',
        { at, entry: entry.key, hashed: entry.key },
      );
    }
    waiting = undefined;
  };

  push('Bảng mới có 4 ngăn, mỗi ngăn là một danh sách rỗng.');

  keys.forEach((key, i) => {
    const value = i + 1;
    const at = indexOf(key);
    const isNew = !buckets[at]!.some((entry) => entry.key === key);
    // Khóa mới dùng luôn khóa hình của nó trong bảng, để ô bay từ "Đang xét" xuống ngăn.
    const incoming: Cell = { key: isNew ? `entry-${key}` : 'incoming', text: `${key}=${value}`, mark: 'now' };
    compared = 0;
    push(
      `Put("${key}", ${value}): hàm băm biến "${key}" thành ${hash(key)}, chia cho ${buckets.length} dư ${at}, vậy vào ngăn ${at}.`,
      'put-index',
      { at, incoming, hashed: key },
    );
    const found = walk(key, 'put-compare', incoming);
    if (found >= 0) {
      buckets[at]![found] = { key, value };
      push(`"${key}" đã có sẵn trong ngăn ${at}: ghi đè giá trị mới là ${value}, không thêm khóa.`, 'put-replace', {
        at,
        entry: key,
        hashed: key,
      });
      return;
    }
    const others = buckets[at]!.length;
    buckets[at]!.push({ key, value });
    count++;
    push(
      others === 0
        ? `Ngăn ${at} đang trống: đặt "${key}" vào, không phải so với khóa nào.`
        : `Va chạm: ngăn ${at} đã có khóa khác, nên nối "${key}" vào cuối chuỗi.`,
      'put-add',
      { at, entry: key, hashed: key },
    );
    if (count > buckets.length) grow();
  });

  const at = indexOf(find);
  const incoming: Cell = { key: 'incoming', text: find, mark: 'now' };
  compared = 0;
  push(`Giờ tra "${find}": băm ra ${hash(find)}, chia cho ${buckets.length} dư ${at}, nên chỉ cần nhìn ngăn ${at}.`, 'get-index', {
    at,
    incoming,
    hashed: find,
  });
  const found = walk(find, 'get-compare', incoming);
  if (found >= 0) {
    push(
      `Tìm thấy "${find}" sau ${compared} lần so, trong bảng có ${count} khóa: trả về ${buckets[at]![found]!.value}.`,
      'get-found',
      { at, entry: find, mark: 'done', hashed: find },
    );
  } else {
    push(
      `Hết ngăn ${at} mà không thấy "${find}": chắc chắn nó không có trong bảng, khỏi nhìn các ngăn khác.`,
      'get-missing',
      { at, hashed: find },
    );
  }
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'hash-implementation', region: 'my-hash-map' },
  inputs: [
    { id: 'keys', label: 'Các khóa thêm vào', hint: 'Tối đa 5 khóa, mỗi khóa 1 đến 3 chữ' },
    { id: 'find', label: 'Khóa cần tra', hint: 'Một khóa, tối đa 3 chữ' },
  ],
  presets: [
    { label: 'Dữ liệu mẫu: có va chạm rồi giãn', values: { keys: 'cat, bee, fox, cow, hen', find: 'cow' } },
    { label: 'Ca đặc biệt: bốn khóa cùng hash', values: { keys: 'Aab, AbC, BBb, BCC, cat', find: 'BCC' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
