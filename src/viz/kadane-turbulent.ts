import { InputError, readInts } from './core/input';
import type { Frame, StepsViz, Values } from './core/types';

const MOST = 8;

function frames(values: Values): Frame[] {
  const nums = readInts(values, 'nums', MOST);
  if (!nums.length) throw new InputError('nums', 'Nhập ít nhất một số.');
  let [up, down, best] = [1, 1, 1];
  const result: Frame[] = [];
  const push = (note: string, line: string, i: number, vars: Frame['vars'] = {}) => {
    const length = Math.max(up, down);
    result.push({
      view: {
        rows: [
          {
            kind: 'bars',
            id: 'heights',
            label: 'nums, vẽ thành cột để thấy lên xuống',
            bars: nums.map((value, at) => ({ key: `b${at}`, value, mark: at === i ? 'now' : at < i && at > i - length ? 'held' : undefined })),
            arrows: [],
            scale: { min: Math.min(0, ...nums), max: Math.max(0, ...nums) },
          },
          {
            kind: 'array',
            id: 'state',
            label: 'Đoạn kết thúc tại i dài bao nhiêu',
            indexes: ['up', 'down', 'best'],
            cells: [
              { key: 'up', text: String(up), mark: line === 'up' ? 'now' : undefined },
              { key: 'down', text: String(down), mark: line === 'down' ? 'now' : undefined },
              { key: 'best', text: String(best), mark: line === 'done' ? 'done' : undefined },
            ],
          },
        ],
      },
      note,
      line,
      vars,
    });
  };

  push('Một số đứng riêng đã là đoạn dài 1.', 'start', 0);
  for (let i = 1; i < nums.length; i++) {
    const [a, b] = [nums[i - 1]!, nums[i]!];
    const line = b > a ? 'up' : b < a ? 'down' : 'flat';
    if (line === 'up') [up, down] = [down + 1, 1];
    else if (line === 'down') [up, down] = [1, up + 1];
    else [up, down] = [1, 1];
    best = Math.max(best, up, down);
    push(
      line === 'flat'
        ? `${a} rồi ${b}: bằng nhau, không lên cũng không xuống. Bắt đầu lại.`
        : Math.max(up, down) === 2
          ? `${a} ${line === 'up' ? 'lên' : 'xuống'} ${b}: ngay trước không có bước đi ${line === 'up' ? 'xuống' : 'lên'} nào để nối, nên đoạn mới chỉ gồm hai số này.`
          : `${a} ${line === 'up' ? 'lên' : 'xuống'} ${b}: nối vào đoạn vừa đi ${line === 'up' ? 'xuống' : 'lên'}, dài ${Math.max(up, down)}. Chiều kia về 1.`,
      line,
      i,
    );
  }
  push(`Đoạn dao động dài nhất có ${best} số.`, 'done', -1, { 'Trả về': best });
  return result;
}

export default {
  kind: 'steps',
  sample: { file: 'kadane', region: 'turbulent' },
  inputs: [{ id: 'nums', label: 'nums', hint: `Tối đa ${MOST} số` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '2, 6, 9, 3, 7, 1, 1, 4' } },
    { label: 'Ca đặc biệt: cứ tăng mãi', values: { nums: '1, 3, 5, 8' } },
  ],
  frames,
} satisfies StepsViz as StepsViz;
