import { InputError, readInt } from './core/input';
import { levels, treeRow } from './core/tree';
import type { Tree } from './core/tree';
import type { Frame, StepsViz, Values } from './core/types';

function frames(values: Values): Frame[] {
  const n = readInt(values, 'n');
  if (n < 0 || n > 4) throw new InputError('n', 'n từ 0 đến 4, lớn hơn thì cây lời gọi quá rộng.');

  // Dựng sẵn cả cây lời gọi để biết chỗ đứng, rồi chỉ vẽ những lời gọi đã xảy ra.
  let made = 0;
  const plan = (x: number): Tree => {
    const node: Tree = { key: `call${made++}`, val: x, left: null, right: null };
    if (x > 1) {
      node.left = plan(x - 1);
      node.right = plan(x - 2);
    }
    return node;
  };
  const root = plan(n);
  const full = treeRow(root, { id: 'tree', label: 'Trong nút là n, bên cạnh là giá trị trả về', badge: () => ' ' });

  const result: Frame[] = [];
  const stack: Tree[] = [];
  const called = new Set<string>();
  const returned = new Map<string, number>();

  const push = (note: string, line: string, vars: Frame['vars'] = {}) => {
    const top = stack.at(-1);
    result.push({
      view: {
        rows: [
          {
            ...full,
            nodes: full.nodes
              .filter(({ key }) => called.has(key))
              .map((node) => ({
                ...node,
                badge: returned.has(node.key) ? String(returned.get(node.key)) : undefined,
                mark:
                  node.key === top?.key ? 'now' : returned.has(node.key) ? 'done' : stack.some(({ key }) => key === node.key) ? 'held' : undefined,
              })),
            edges: full.edges.filter(({ to }) => called.has(to)),
          },
          {
            kind: 'stack',
            id: 'calls',
            label: 'Call stack',
            room: levels(root),
            items: stack.map((node, level) => ({
              key: `frame-${node.key}`,
              text: `Fib(${node.val})`,
              mark: level === stack.length - 1 ? 'now' : 'held',
            })),
          },
        ],
      },
      note,
      line,
      vars: { 'Số lời gọi': called.size, ...vars },
    });
  };

  const fib = (node: Tree, line: string): number => {
    const x = node.val;
    stack.push(node);
    called.add(node.key);
    push(
      x <= 1
        ? `Gọi Fib(${x}): trường hợp dừng, trả về ${x}.`
        : `Gọi Fib(${x}). Nó cần Fib(${x - 1}) trước, nên sẽ đi hết nhánh trái rồi mới sang nhánh phải.`,
      x <= 1 ? 'base' : line,
    );
    let value = x;
    if (node.left && node.right) {
      const a = fib(node.left, 'first');
      const b = fib(node.right, 'second');
      value = a + b;
      push(`Hai lời gọi con đã trả về ${a} và ${b}. Fib(${x}) = ${value}.`, 'return');
    }
    returned.set(node.key, value);
    stack.pop();
    return value;
  };
  const value = fib(root, 'first');
  push(
    n > 3
      ? `Xong: ${value}. Để ý Fib(2) được tính 2 lần, từ đầu tới cuối. n càng lớn thì càng lặp nhiều.`
      : `Xong: ${value}, sau ${called.size} lời gọi.`,
    'return',
    { 'Trả về': value },
  );
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'recursion', region: 'fib' },
  inputs: [{ id: 'n', label: 'n', hint: 'Từ 0 đến 4' }],
  presets: [
    { label: 'Dữ liệu mẫu: Fib(4)', values: { n: '4' } },
    { label: 'Ca đặc biệt: Fib(1)', values: { n: '1' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
