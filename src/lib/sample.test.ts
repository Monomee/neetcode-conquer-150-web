import { expect, test } from 'vitest';
import { extract } from './sample';

const source = [
  'class A',
  '{',
  '    #region ngoai',
  '    int a = 1; //# first',
  '    #region trong',
  '    if (a > 0)',
  '        a++; // giữ lại //# second',
  '    #endregion',
  '',
  '    a--;',
  '    #endregion',
  '}',
].join('\r\n');

test('lấy đúng đoạn, bỏ thụt lề chung, bỏ dòng region và nhãn', () => {
  expect(extract(source, 'ngoai')).toEqual({
    code: 'int a = 1;\nif (a > 0)\n    a++; // giữ lại\n\na--;',
    labels: { first: 1, second: 3 },
  });
});

test('lấy được region nằm bên trong region khác', () => {
  expect(extract(source, 'trong').code).toBe('if (a > 0)\n    a++; // giữ lại');
});

test('báo lỗi khi không có region', () => {
  expect(() => extract(source, 'khac')).toThrow('khac');
});
