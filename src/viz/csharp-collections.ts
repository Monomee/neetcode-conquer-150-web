import type { DirectViz, Frame, Values } from './core/types';

const COSTS = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'không có'] as const;
type Cost = (typeof COSTS)[number];

const NAMES = [
  'int[]',
  'List',
  'LinkedList',
  'Stack',
  'Queue',
  'HashSet',
  'Dictionary',
  'SortedDictionary',
  'PriorityQueue',
] as const;
type Name = (typeof NAMES)[number];

type Operation = {
  label: string;
  note: string;
  /** Loại không ghi ở đây thì không có sẵn thao tác này. */
  costs: Partial<Record<Name, Cost>>;
  /** Cách gọi trong C#, ghi cho những loại rẻ nhất. */
  calls: Partial<Record<Name, string>>;
};

const OPERATIONS: Record<string, Operation> = {
  add: {
    label: 'Thêm một phần tử',
    note: 'Hầu hết đều thêm trong O(1). Hai loại có thứ tự tốn O(log n) để tìm chỗ. Mảng có độ dài cố định nên không thêm được.',
    costs: {
      List: 'O(1)',
      LinkedList: 'O(1)',
      Stack: 'O(1)',
      Queue: 'O(1)',
      HashSet: 'O(1)',
      Dictionary: 'O(1)',
      SortedDictionary: 'O(log n)',
      PriorityQueue: 'O(log n)',
    },
    calls: {
      List: 'Add',
      LinkedList: 'AddLast',
      Stack: 'Push',
      Queue: 'Enqueue',
      HashSet: 'Add',
      Dictionary: 'Add',
    },
  },
  index: {
    label: 'Đọc phần tử thứ i',
    note: 'Chỉ mảng và List nhảy thẳng tới vị trí i. LinkedList phải đi từng mắt xích từ đầu.',
    costs: { 'int[]': 'O(1)', List: 'O(1)', LinkedList: 'O(n)' },
    calls: { 'int[]': 'nums[i]', List: 'list[i]' },
  },
  find: {
    label: 'Hỏi có x không',
    note: 'HashSet và Dictionary tính ra ngay chỗ cần nhìn. Các loại xếp hàng dài phải dò từng phần tử.',
    costs: {
      'int[]': 'O(n)',
      List: 'O(n)',
      LinkedList: 'O(n)',
      Stack: 'O(n)',
      Queue: 'O(n)',
      HashSet: 'O(1)',
      Dictionary: 'O(1)',
      SortedDictionary: 'O(log n)',
    },
    calls: { HashSet: 'Contains', Dictionary: 'ContainsKey' },
  },
  first: {
    label: 'Lấy ra cái vào trước nhất',
    note: 'Queue sinh ra để làm việc này. List cũng lấy được ở đầu, nhưng phải dời mọi phần tử còn lại.',
    costs: { List: 'O(n)', LinkedList: 'O(1)', Queue: 'O(1)' },
    calls: { LinkedList: 'RemoveFirst', Queue: 'Dequeue' },
  },
  last: {
    label: 'Lấy ra cái vào sau cùng',
    note: 'Stack sinh ra để làm việc này. List cũng rẻ, vì phía sau phần tử cuối không còn gì để dời.',
    costs: { List: 'O(1)', LinkedList: 'O(1)', Stack: 'O(1)' },
    calls: { List: 'RemoveAt(Count - 1)', LinkedList: 'RemoveLast', Stack: 'Pop' },
  },
  min: {
    label: 'Lấy ra cái nhỏ nhất',
    note: 'PriorityQueue và SortedDictionary luôn giữ sẵn cái nhỏ nhất ở chỗ dễ lấy. Loại khác phải nhìn hết mới biết.',
    costs: {
      List: 'O(n)',
      LinkedList: 'O(n)',
      HashSet: 'O(n)',
      Dictionary: 'O(n)',
      SortedDictionary: 'O(log n)',
      PriorityQueue: 'O(log n)',
    },
    calls: { SortedDictionary: 'First, Remove', PriorityQueue: 'Dequeue' },
  },
  sorted: {
    label: 'Duyệt từ nhỏ tới lớn',
    note: 'Chỉ SortedDictionary giữ sẵn mọi khóa theo thứ tự. Loại khác phải sắp xếp trước, hoặc lấy ra lần lượt.',
    costs: {
      ...Object.fromEntries(NAMES.map((name) => [name, 'O(n log n)'])),
      SortedDictionary: 'O(n)',
    },
    calls: { SortedDictionary: 'foreach' },
  },
};

function show({ op }: Values): Frame {
  const { note, costs, calls } = OPERATIONS[op!]!;
  const cost = (name: Name): Cost => costs[name] ?? 'không có';
  const rank = (name: Name) => COSTS.indexOf(cost(name));
  const sorted = [...NAMES].sort((a, b) => rank(a) - rank(b));
  return {
    view: {
      rows: [
        {
          kind: 'hash',
          id: 'collections',
          label: 'Xếp từ rẻ tới đắt',
          entries: sorted.map((name) => ({
            key: name,
            name,
            value: cost(name),
            mark:
              cost(name) === 'không có' ? 'out' : rank(name) === rank(sorted[0]!) ? 'done' : undefined,
          })),
        },
      ],
    },
    note,
    vars: calls,
  };
}

export default {
  kind: 'direct',
  inputs: [],
  presets: Object.entries(OPERATIONS).map(([op, { label }]) => ({ label, values: { op } })),
  show,
} satisfies DirectViz as DirectViz;
