import { branchRow } from './core/branch';
import type { Branch } from './core/branch';
import type { DirectViz, Frame, Values } from './core/types';

/** Cây lời gọi của Fibonacci bản thường, khóa theo thứ tự gọi. */
function callTree(n: number): { root: Branch; all: Branch[] } {
  const all: Branch[] = [];
  const grow = (val: number): Branch => {
    const node: Branch = { key: `call${all.length}`, text: String(val), children: [] };
    all.push(node);
    if (val > 1) node.children.push(grow(val - 1), grow(val - 2));
    return node;
  };
  return { root: grow(n), all };
}

function show(values: Values): Frame {
  const memo = values.memo === '1';
  const n = Number(values.n);
  const focus = Math.min(Number(values.focus), n);
  const { root, all } = callTree(n);
  const known = new Set<string>();
  const called = new Set<Branch>();
  const reused = new Set<Branch>();
  const fib = (node: Branch) => {
    called.add(node);
    if (!node.children.length) return;
    if (memo && known.has(node.text)) {
      reused.add(node);
      return;
    }
    node.children.forEach(fib);
    known.add(node.text);
  };
  fib(root);
  const times = all.filter((node) => node.text === String(focus) && called.has(node)).length;
  return {
    view: {
      rows: [
        branchRow([root], {
          id: 'tree',
          label: `Mọi lời gọi của fib(${n}), số trong nút là n`,
          columns: 8,
          rows: 5,
          mark: (node) => (!called.has(node) ? 'out' : node.text === String(focus) ? 'now' : reused.has(node) ? 'done' : memo ? 'held' : undefined),
        }),
      ],
    },
    note: memo
      ? 'Nút có dấu tích lấy sẵn đáp án trong memo. Nút bị gạch là lời gọi không bao giờ phải xảy ra.'
      : `fib(${focus}) được gọi ${times} lần, lần nào cũng làm lại từ đầu. Rê chuột vào nút khác để đếm.`,
    vars: { 'Số lời gọi': called.size, [`Số lần gọi fib(${focus})`]: times },
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: [
    { label: 'Đệ quy thường', values: { n: '5', memo: '0', focus: '2' } },
    { label: 'Có ghi nhớ', values: { memo: '1' } },
  ],
  sliders: [{ id: 'n', label: 'Tính fib của', stops: [2, 3, 4, 5] }],
  hover: true,
  pick(values, key) {
    const at = Number(/^call(\d+)$/.exec(key)?.[1]);
    const node = callTree(Number(values.n)).all[at];
    return node && { ...values, focus: node.text };
  },
  show,
} satisfies DirectViz as DirectViz;
