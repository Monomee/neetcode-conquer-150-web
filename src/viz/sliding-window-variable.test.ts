import { expect, test } from 'vitest';
import type { ArrayRow } from './core/types';
import steps from './sliding-window-variable';
import edges from './sliding-window-variable-edges';

const sum = (nums: number[]) => nums.reduce((a, b) => a + b, 0);
const random = (from: number, to: number) => from + Math.floor(Math.random() * (to - from + 1));
const tryAll = (nums: number[], target: number) => {
  let best = 0;
  for (let l = 0; l < nums.length; l++)
    for (let r = l; r < nums.length; r++)
      if (sum(nums.slice(l, r + 1)) >= target && (best === 0 || r - l + 1 < best)) best = r - l + 1;
  return best;
};

test('không có số âm: khung cuối khớp cách thử mọi đoạn, sum luôn đúng với cửa sổ', () => {
  for (let round = 0; round < 300; round++) {
    const nums = Array.from({ length: random(0, 8) }, () => random(0, 7));
    const target = random(1, 20);
    const frames = steps.frames({ nums: nums.join(', '), target: String(target) });
    const expected = tryAll(nums, target);

    const last = frames.at(-1)!;
    expect(last.vars!['Trả về'], `${nums} target=${target}`).toBe(expected);
    const { window: found } = last.view.rows[0] as ArrayRow;
    if (expected > 0) {
      expect(found!.to - found!.from + 1).toBe(expected);
      expect(sum(nums.slice(found!.from, found!.to + 1))).toBeGreaterThanOrEqual(target);
    }

    for (const { view, vars, line } of frames.slice(0, -1)) {
      const { window } = view.rows[0] as ArrayRow;
      const inside = window ? nums.slice(window.from, window.to + 1) : [];
      expect(vars!['sum']).toBe(sum(inside));
      if (line === 'record') expect(sum(inside)).toBeGreaterThanOrEqual(target);
    }
  }
});

test('có số âm mà ra sai thì khung cuối nói rõ và chỉ ra đoạn bị bỏ sót', () => {
  const last = steps.frames({ nums: '3, -5, 4, 1', target: '5' }).at(-1)!;
  expect(last.vars!['Trả về']).toBe(0);
  expect(last.vars!['Đáp án đúng']).toBe(2);
  expect((last.view.rows[0] as ArrayRow).window).toMatchObject({ from: 2, to: 3 });
  expect(last.note).toMatch(/bỏ sót/);
});

test('có số âm: chỉ báo sai khi thật sự sai', () => {
  for (let round = 0; round < 300; round++) {
    const nums = Array.from({ length: random(1, 8) }, () => random(-6, 6));
    const target = random(1, 10);
    const { vars } = steps.frames({ nums: nums.join(', '), target: String(target) }).at(-1)!;
    const expected = tryAll(nums, target);
    expect(vars!['Đáp án đúng']).toBe(vars!['Trả về'] === expected ? undefined : expected);
  }
});

test('kéo hai mép: trạng thái khớp tổng thật', () => {
  for (let round = 0; round < 300; round++) {
    const nums = Array.from({ length: random(1, 8) }, () => random(0, 7));
    const target = random(1, 20);
    const r = random(0, nums.length - 1);
    const l = random(0, r);
    const { view, vars } = edges.show({ nums: nums.join(' '), target: String(target), l: String(l), r: String(r) });
    const total = sum(nums.slice(l, r + 1));
    expect(vars!['sum']).toBe(total);
    expect((view.rows[0] as ArrayRow).window).toEqual({ from: l, to: r, mark: total >= target ? 'done' : 'wrong' });
  }
});

test('mảng rỗng không lỗi', () => {
  expect(steps.frames({ nums: '', target: '5' }).at(-1)!.vars!['Trả về']).toBe(0);
  expect(edges.show({ nums: '', target: '5', l: '0', r: '0' }).note).toMatch(/rỗng/);
});

test.each(['0', '-3', ''])('từ chối target "%s"', (target) => {
  expect(() => steps.frames({ nums: '1, 2', target })).toThrow('target');
  expect(() => edges.show({ nums: '1, 2', target, l: '0', r: '0' })).toThrow('target');
});

test('kéo hai mép: lời gợi ý không bảo làm việc bất khả thi', () => {
  const show = (nums: string, l: string, r: string) => edges.show({ nums, target: '9', l, r }).note;
  expect(show('1, 2, 3', '0', '1')).toMatch(/Mở mép phải/);
  expect(show('1, 2, 3', '1', '2')).not.toMatch(/Mở mép phải/);
  expect(() => show('1, -2, 3', '0', '1')).toThrow('không âm');
});
