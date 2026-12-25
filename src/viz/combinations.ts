import { branchRow } from './core/branch';
import type { Branch } from './core/branch';
import type { DirectViz, Frame, Values } from './core/types';

const N = 4;

/** Nút hỏng là nút không thể đủ k số nữa: đang có `size` số mà sau `last` chỉ còn N - last số. */
const hopeless = (last: number, size: number, k: number) => size + (N - last) < k;

function show(values: Values): Frame {
  const k = Number(values.k);
  const prune = values.prune === '1';
  let visited = 0;
  let found = 0;
  const dead = new Set<string>();
  const full = new Set<string>();
  const grow = (last: number, size: number, key: string): Branch => {
    visited++;
    if (size === k) {
      found++;
      full.add(key);
    } else if (hopeless(last, size, k)) dead.add(key);
    const children: Branch[] = [];
    for (let i = last + 1; size < k && i <= N; i++) {
      if (!prune || !hopeless(i, size + 1, k)) children.push(grow(i, size + 1, `${key}-${i}`));
    }
    return { key, text: size ? String(last) : '', children };
  };
  const root = grow(0, 0, 'pick');
  return {
    view: {
      rows: [
        branchRow([root], {
          id: 'tree',
          label: `Chọn ${k} trong 4 số: 1, 2, 3, 4`,
          columns: 8,
          rows: N + 1,
          mark: ({ key }) => (full.has(key) ? 'done' : dead.has(key) ? 'out' : undefined),
        }),
      ],
    },
    note: prune
      ? `Có cắt: không bước vào nút nào chắc chắn thiếu số. Chỉ ghé ${visited} nút, vẫn đủ ${found} kết quả.`
      : dead.size
        ? `Không cắt: ghé ${visited} nút. Có ${dead.size} nút bị gạch, vào đó rồi mới biết không đủ ${k} số.`
        : `Không cắt: ghé ${visited} nút. Với k = ${k} thì không nút nào thừa.`,
    vars: { 'Số nút phải ghé': visited, 'Kết quả': found },
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'Không cắt nhánh', values: { k: '3', prune: '0' } },
    { label: 'Có cắt nhánh', values: { prune: '1' } },
  ],
  sliders: [{ id: 'k', label: 'Chọn mấy số', stops: [1, 2, 3, 4] }],
  show,
} satisfies DirectViz as DirectViz;
