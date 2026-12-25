import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { isDue, lessonKey, load, merge, nextItem, parse, save, serialize, type Progress } from './progress';

const solved = (date: string) => ({ status: 'solved', date }) as const;
const hint = (date: string) => ({ status: 'hint', date }) as const;

test('bài cần xem gợi ý đến hạn sau đúng 3 ngày, kể cả qua tháng', () => {
  expect(isDue(hint('2026-12-30'), '2027-01-01')).toBe(false);
  expect(isDue(hint('2026-12-30'), '2027-01-02')).toBe(true);
});

test('bài tự giải được đến hạn sau đúng 30 ngày', () => {
  expect(isDue(solved('2026-12-01'), '2026-12-30')).toBe(false);
  expect(isDue(solved('2026-12-01'), '2026-12-31')).toBe(true);
});

// hard và light là phần tùy chọn: được phép bỏ qua để đi tiếp
const items = [
  { id: 'a', optional: false },
  { id: 'hard', optional: true },
  { id: 'light', optional: true },
  { id: 'b', optional: false },
  { id: 'c', optional: false },
];

test('bài tiếp theo là bài chưa làm đầu tiên theo lộ trình', () => {
  expect(nextItem(items, {})?.id).toBe('a');
  expect(nextItem(items, { a: hint('2026-12-01') })?.id).toBe('hard');
});

test('đã làm bài chính phía sau thì không kéo về bài tùy chọn đã bỏ qua', () => {
  expect(nextItem(items, { a: solved('2026-12-01'), b: solved('2026-12-01') })?.id).toBe('c');
});

test('bài chính bị bỏ sót thì vẫn kéo về', () => {
  expect(nextItem(items, { b: solved('2026-12-01') })?.id).toBe('a');
});

test('bài học trùng id với bài tập thì vẫn đánh dấu riêng', () => {
  const both = [
    { id: lessonKey('subsets'), optional: true },
    { id: 'subsets', optional: false },
  ];
  expect(nextItem(both, {})?.id).toBe(lessonKey('subsets'));
  expect(nextItem(both, { [lessonKey('subsets')]: solved('2026-12-01') })?.id).toBe('subsets');
});

test('hết bài chính thì quay lại bài tùy chọn, hết sạch thì không còn bài nào', () => {
  const main = { a: solved('2026-12-01'), b: solved('2026-12-01'), c: solved('2026-12-01') };
  expect(nextItem(items, main)?.id).toBe('hard');
  expect(
    nextItem(items, { ...main, hard: hint('2026-12-01'), light: hint('2026-12-01') }),
  ).toBeUndefined();
});

test('xuất rồi nhập lại ra đúng dữ liệu cũ', () => {
  const progress: Progress = { a: solved('2026-12-01'), b: hint('2026-12-02') };
  expect(parse(serialize(progress))).toEqual(progress);
});

test.each([
  ['không phải JSON', 'abc'],
  ['null', 'null'],
  ['file JSON khác', '{"name":"x"}'],
  ['phiên bản lạ', '{"version":2,"problems":{}}'],
  ['problems là mảng', '{"version":1,"problems":[]}'],
  ['trạng thái lạ', '{"version":1,"problems":{"a":{"status":"x","date":"2026-12-01"}}}'],
  ['bài là null', '{"version":1,"problems":{"a":null}}'],
  ['ngày không có thật', '{"version":1,"problems":{"a":{"status":"hint","date":"2026-02-30"}}}'],
  ['ngày sai dạng', '{"version":1,"problems":{"a":{"status":"hint","date":"hôm qua"}}}'],
])('từ chối file sai: %s', (_name, text) => {
  expect(() => parse(text)).toThrow('Không đọc được file');
});

test('gộp hai bản: mỗi bài giữ lần đánh dấu mới hơn', () => {
  expect(
    merge(
      { a: hint('2026-12-01'), b: solved('2026-12-09'), c: hint('2026-12-01') },
      { a: solved('2026-12-05'), b: hint('2026-12-02'), d: hint('2026-12-03') },
    ),
  ).toEqual({
    a: solved('2026-12-05'),
    b: solved('2026-12-09'),
    c: hint('2026-12-01'),
    d: hint('2026-12-03'),
  });
});

let store: Map<string, string>;
beforeEach(() => {
  store = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
  });
});
afterEach(() => vi.unstubAllGlobals());

test('lưu rồi đọc lại được, chưa có gì thì rỗng', () => {
  expect(load()).toEqual({});
  expect(save({ a: solved('2026-12-01') })).toBe(true);
  expect(load()).toEqual({ a: solved('2026-12-01') });
});

test('dữ liệu hỏng thì đọc ra rỗng nhưng vẫn giữ một bản sao', () => {
  save({});
  const key = [...store.keys()][0]!;
  store.set(key, '{hỏng');
  expect(load()).toEqual({});
  save({ a: solved('2026-12-01') });
  expect([...store.values()]).toContain('{hỏng');
});

test('trình duyệt chặn localStorage thì không ném lỗi', () => {
  const blocked = () => {
    throw new Error('SecurityError');
  };
  vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked });
  expect(load()).toEqual({});
  expect(save({})).toBe(false);
});
