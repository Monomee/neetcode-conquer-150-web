import { InputError, readInts } from './core/input';
import type { DirectViz, Frame, Values } from './core/types';

const MOST = 8;

function show(values: Values): Frame {
  const nums = readInts(values, 'nums', MOST);
  if (!nums.length) throw new InputError('nums', 'Nhập ít nhất một số.');
  const i = Math.min(Number(values.i), nums.length - 1);
  const run: number[] = [];
  const start: number[] = []; // đoạn kết thúc tại mỗi vị trí bắt đầu từ đâu
  nums.forEach((x, at) => {
    const go = at > 0 && run[at - 1]! > 0;
    run.push(go ? run[at - 1]! + x : x);
    start.push(go ? start[at - 1]! : at);
  });
  const best = Math.max(...run.slice(0, i + 1));
  const x = nums[i]!;
  const before = run[i - 1];
  return {
    view: {
      rows: [
        {
          kind: 'bars',
          id: 'run',
          label: 'Tổng của đoạn kết thúc tại mỗi vị trí',
          bars: run.slice(0, i + 1).map((value, at) => ({ key: `run${at}`, value, mark: at === i ? 'now' : at >= start[i]! ? 'held' : undefined })),
          arrows: [],
          scale: { min: Math.min(0, ...run), max: Math.max(0, ...run) },
        },
        {
          kind: 'array',
          id: 'nums',
          label: 'nums, đoạn đang giữ màu xanh dương',
          cells: nums.map((value, at) => ({ key: `n${at}`, text: String(value), mark: at === i ? 'now' : at >= start[i]! && at < i ? 'held' : undefined })),
        },
      ],
    },
    note:
      before === undefined
        ? `Vị trí đầu tiên: chưa có gì để nối, đoạn chỉ gồm ${x}.`
        : before > 0
          ? `Đoạn trước đang có ${before}, là số dương nên có ích: đi tiếp, được ${before} + ${x < 0 ? `(${x})` : x} = ${run[i]}.`
          : `Đoạn trước đang có ${before}, mang theo chỉ ${before < 0 ? 'thiệt' : 'thừa'}: cắt bỏ, bắt đầu lại từ ${x}.`,
    vars: { 'Tổng tại đây': run[i]!, 'Cao nhất tới giờ': best },
  };
}

export default {
  kind: 'direct',
  inputs: [{ id: 'nums', label: 'nums', hint: `Tối đa ${MOST} số` }],
  presets: [
    { label: 'Dữ liệu mẫu', values: { nums: '4, -6, 3, 5, -2, 4, -9, 6', i: '5' } },
    { label: 'Ca đặc biệt: toàn số âm', values: { nums: '-4, -2, -5, -1, -3', i: '4' } },
  ],
  sliders: [{ id: 'i', label: 'Đang đứng ở', stops: Array.from({ length: MOST }, (_, i) => i) }],
  show,
} satisfies DirectViz as DirectViz;
