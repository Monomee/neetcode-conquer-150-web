import { InputError, readInts } from './input';
import type { Values } from './types';

export const DIRECTIONS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;
const MAX_ROWS = 5;
const MAX_COLS = 7;

/** Lưới gõ từng hàng, cách nhau dấu cách: "0010 0110". Chỉ nhận các chữ số trong `allowed`. */
export function readMap(values: Values, field: string, allowed = '01'): number[][] {
  const rows = (values[field] ?? '').split(/[\s,/]+/).filter(Boolean);
  if (rows.length === 0) throw new InputError(field, 'Nhập ít nhất một hàng.');
  if (rows.length > MAX_ROWS || rows[0]!.length > MAX_COLS) throw new InputError(field, `Lưới tối đa ${MAX_ROWS} hàng, ${MAX_COLS} cột.`);
  if (rows.some((row) => row.length !== rows[0]!.length)) throw new InputError(field, 'Các hàng phải dài bằng nhau.');
  if (rows.some((row) => [...row].some((x) => !allowed.includes(x)))) throw new InputError(field, `Mỗi ô chỉ là ${[...allowed].join(' hoặc ')}.`);
  return rows.map((row) => [...row].map(Number));
}

export const writeMap = (grid: number[][]) => grid.map((row) => row.join('')).join(' ');
export const cellKey = (r: number, c: number) => `cell${r}-${c}`;

/** Bấm vào một ô thì đổi giá trị của nó. */
export function toggle(values: Values, field: string, key: string, change: (value: number) => number): Values | undefined {
  const [, r, c] = /^cell(\d+)-(\d+)$/.exec(key) ?? [];
  if (r === undefined) return undefined;
  return {
    ...values,
    [field]: writeMap(readMap(values, field, '0123456789').map((row, i) => row.map((x, j) => (i === Number(r) && j === Number(c) ? change(x) : x)))),
  };
}

/** Vị trí một ô, gõ dạng "r, c". */
export function readSpot(values: Values, field: string, grid: number[][]): [number, number] {
  const [r, c, more] = readInts(values, field, 2);
  if (r === undefined || c === undefined || more !== undefined) throw new InputError(field, 'Nhập hai số: hàng, cột. Ví dụ đúng: 0, 2.');
  if (grid[r]?.[c] === undefined) throw new InputError(field, `Ô (${r}, ${c}) nằm ngoài lưới.`);
  return [r, c];
}
