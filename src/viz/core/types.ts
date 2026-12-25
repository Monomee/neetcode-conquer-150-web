/** Nghĩa của màu, giống nhau ở mọi bài (docs/PLAN.md mục 7). */
export type Mark = 'now' | 'held' | 'done' | 'out' | 'wrong';

/** `key` giữ nguyên giữa hai khung thì ô trượt sang chỗ mới. `from` là khóa của ô mà nó bay ra. */
type Moving = { key: string; mark?: Mark; from?: string };
export type Cell = Moving & { text: string };
export type Entry = Moving & { name: string; value: string; pulse?: boolean };

export type ArrayRow = {
  kind: 'array';
  id: string;
  label: string;
  cells: (Cell | null)[]; // null là ô trống
  indexes?: string[]; // chữ dưới mỗi ô, mặc định là 0, 1, 2...
  shift?: number; // lệch sang phải bao nhiêu ô, để xếp hai hàng so le
  pointers?: { index: number; label: string }[]; // có mặt ở mọi khung nếu hàng có con trỏ
  window?: { from: number; to: number; mark?: Mark }; // khung bao một đoạn, tính cả hai mép
};
export type HashRow = { kind: 'hash'; id: string; label: string; entries: Entry[] };
/** Biểu đồ đường, trục bắt đầu từ 0. Điểm cuối chạm `yMax` trước `xMax` nghĩa là đường vọt ra ngoài. */
export type ChartRow = {
  kind: 'chart';
  id: string;
  label: string;
  xLabel: string;
  xMax: number;
  yMax: number;
  curves: { key: string; label: string; points: [number, number][]; mark?: Mark }[];
};
/** Bên trong bảng băm. `incoming` là khóa đang xét, chưa nằm trong ngăn nào. */
export type BucketsRow = {
  kind: 'buckets';
  id: string;
  label: string;
  incoming?: Cell | false; // false là không có hàng "Đang xét"
  buckets: { name: string; mark?: Mark; chain: Cell[] }[];
};
/** Chồng đứng, phần tử cuối của `items` là đỉnh. `room` là số tầng chừa sẵn, bằng nhau ở mọi khung. */
export type StackRow = { kind: 'stack'; id: string; label: string; room: number; items: Cell[] };
/** Mỗi số là một cột, không âm. Mũi tên nối từ cột `from` tới cột `to` cao hơn nó. */
export type BarsRow = {
  kind: 'bars';
  id: string;
  label: string;
  bars: (Moving & { value: number })[];
  arrows: { from: number; to: number }[];
  scale?: { min: number; max: number }; // có số âm thì cho biết trước hai đầu, cột âm treo xuống dưới vạch 0
};
/** Các đoạn trên trục thời gian từ 0 tới `max`. `at` là vạch quét. Làn `drag` kéo được, mỗi đơn vị một ô. */
export type SpansRow = {
  kind: 'spans';
  id: string;
  label: string;
  max: number;
  lanes: { name: string; bars: (Cell & { start: number; end: number })[] }[];
  at?: number;
  drag?: number;
};
/** Lưới hàng và cột, `cells[r][c]`. null là ô trống. Không đặt tên thì hàng và cột ghi 0, 1, 2... */
export type GridRow = {
  kind: 'grid';
  id: string;
  label: string;
  cells: (Cell | null)[][];
  rowNames?: string[];
  colNames?: string[];
};
/** Trục số: trước `l` là không được, sau `r` là được, đoạn [l, r] chưa biết. */
export type LineRow = {
  kind: 'line';
  id: string;
  label: string;
  min: number;
  max: number;
  l: number;
  r: number;
  guess?: number;
};
/**
 * Nút và mũi tên: danh sách liên kết, cây, đồ thị. `x`, `y` tính bằng ô.
 * `note` là tên con trỏ ghi trên nút. `badge` là chữ nhỏ bên cạnh nút. `plain` là chỉ có chữ, như null.
 */
export type GraphNode = Cell & {
  x: number;
  y: number;
  note?: string;
  badge?: string;
  badgeLeft?: boolean;
  plain?: boolean;
};
/**
 * `shift` đẩy mũi tên lệch sang bên vài px, để vẽ hai chiều. `arc` là vòng xuống dưới bao nhiêu ô.
 * `text` là trọng số, ghi cạnh điểm giữa.
 */
export type GraphEdge = { key: string; from: string; to: string; mark?: Mark; shift?: number; arc?: number; text?: string };
export type GraphRow = {
  kind: 'graph';
  id: string;
  label: string;
  columns: number;
  rows: number;
  nodes: GraphNode[];
  edges: GraphEdge[];
  round?: boolean;
  arrows?: boolean;
};
export type ViewState = {
  rows: (ArrayRow | HashRow | ChartRow | BucketsRow | StackRow | BarsRow | GridRow | LineRow | GraphRow | SpansRow)[];
};

export type Frame = {
  view: ViewState;
  note: string; // một câu tiếng Việt: vừa làm gì, vì sao
  line?: string; // nhãn "//# ten" trong code mẫu
  vars?: Record<string, string | number>;
};

export type Values = Record<string, string>;
type Input = { id: string; label: string; hint: string };
type Sample = { file: string; region: string };
/** Bấm vào ô hay nút có khóa `key` trên hình. Trả về giá trị mới, hoặc undefined nếu ô đó không bấm được. */
type Pick = (values: Values, key: string) => Values | undefined;

/**
 * Nhập dữ liệu, thuật toán chạy ra danh sách khung.
 * Không có `sample` khi bài chỉ dạy cơ chế bằng hình, vì code sẽ lộ lời giải một bài tập.
 */
export type StepsViz = {
  kind: 'steps';
  sample?: Sample;
  inputs: Input[];
  presets: { label: string; values: Values }[];
  pick?: Pick;
  frames(values: Values): Frame[];
};

/** Người học bấm thao tác, mỗi thao tác nối thêm khung vào cuối. */
export type ActionsViz = {
  kind: 'actions';
  sample: Sample;
  actions: { id: string; label: string }[];
  presets: { label: string; ops: string[] }[];
  blocked(ops: string[], id: string): string | undefined; // lý do không bấm được
  frames(ops: string[]): Frame[];
};

/**
 * Người học đổi một giá trị, hình đổi ngay: kéo hai mép của một đoạn (`range`),
 * kéo các thanh qua từng mốc (`sliders`), hoặc chỉ bấm các nút `presets`.
 */
export type DirectViz = {
  kind: 'direct';
  inputs: Input[];
  presets: { label: string; values: Values }[];
  range?: { row: string; start: Input; end: Input; size(values: Values): number };
  sliders?: { id: string; label: string; stops: number[] }[];
  pick?: Pick;
  hover?: boolean; // rê chuột qua là chọn, khỏi bấm
  show(values: Values): Frame;
};

export type Viz = StepsViz | ActionsViz | DirectViz;
