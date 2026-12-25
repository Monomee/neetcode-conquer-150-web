import { expect, test } from 'vitest';
import { fold, matches } from './search';

test('bỏ dấu, bỏ hoa thường, kể cả chữ đ', () => {
  expect(fold('Đường đi ƯỚC tính')).toBe('duong di uoc tinh');
  // Có bộ gõ tách dấu thành ký tự riêng.
  expect(fold('quy hoạch'.normalize('NFD'))).toBe('quy hoach');
});

const text = 'two-pointers Hai con trỏ Dùng hai vị trí cùng di chuyển';
test.each([
  ['con tro', true],
  ['CON TRỎ', true],
  ['trỏ hai', true], // khác thứ tự
  ['two pointers', true],
  ['two-pointers', true],
  ['  ', true], // chưa gõ gì thì hiện hết
  ['con heap', false], // phải khớp mọi từ
])('tìm "%s"', (query, found) => {
  expect(matches(text, query)).toBe(found);
});
