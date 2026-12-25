import type { Values } from './types';

/** Lỗi do người học nhập sai, hiện ngay cạnh ô `field`. */
export class InputError extends Error {
  constructor(
    public field: string,
    message: string,
  ) {
    super(message);
  }
}

const LIMIT = 99;

export function readInt(values: Values, field: string, limit = LIMIT): number {
  const text = (values[field] ?? '').trim();
  if (!/^[+-]?\d+$/.test(text)) throw new InputError(field, `${field} phải là một số nguyên.`);
  const value = Number(text);
  if (Math.abs(value) > limit) {
    throw new InputError(field, `Mỗi số nằm trong khoảng -${limit} đến ${limit} để hình đọc được.`);
  }
  return value;
}

/** Các số nguyên cách nhau bằng dấu phẩy hoặc dấu cách. Để trống là mảng rỗng. */
export function readInts(values: Values, field: string, max: number): number[] {
  const parts = (values[field] ?? '').split(/[\s,]+/).filter(Boolean);
  if (parts.length > max) throw new InputError(field, `Nhập tối đa ${max} số để hình đọc được.`);
  return parts.map((part) => {
    if (!/^[+-]?\d+$/.test(part)) {
      throw new InputError(field, `"${part}" không phải số nguyên. Ví dụ đúng: 3, -1, 4.`);
    }
    return readInt({ [field]: part }, field);
  });
}

/** Như readInts, nhưng mảng phải xếp tăng dần (được phép trùng). */
export function readSorted(values: Values, field: string, max: number): number[] {
  const nums = readInts(values, field, max);
  const at = nums.findIndex((x, i) => i > 0 && x < nums[i - 1]!);
  if (at > 0) {
    throw new InputError(field, `Mảng phải xếp tăng dần, mà ${nums[at]} lại đứng sau ${nums[at - 1]}.`);
  }
  return nums;
}

/** Các từ cách nhau bằng dấu phẩy hoặc dấu cách. */
export function readWords(values: Values, field: string, max: number, length: number): string[] {
  const words = (values[field] ?? '').split(/[\s,]+/).filter(Boolean);
  if (words.length > max) {
    throw new InputError(field, max === 1 ? 'Nhập đúng một khóa thôi.' : `Nhập tối đa ${max} khóa để hình đọc được.`);
  }
  return words.map((word) => readWord({ [field]: word }, field, length).join(''));
}

export function readWord(values: Values, field: string, max: number): string[] {
  const chars = [...(values[field] ?? '').trim().normalize('NFC')];
  if (chars.length > max) {
    throw new InputError(field, `Nhập tối đa ${max} ký tự để hình đọc được.`);
  }
  if (!chars.every((char) => /[\p{L}\p{N}]/u.test(char))) {
    throw new InputError(field, 'Chỉ dùng chữ cái và chữ số, không có dấu cách.');
  }
  return chars;
}
