// Áp dụng cho mọi hình minh họa: dữ liệu mẫu chạy được, chữ đủ, hình vừa màn 360 px, nhãn dòng code có thật.
import { describe, expect, test } from 'vitest';
import { extract } from '../lib/sample';
import { columnsOf, layout } from './core/layout';
import type { Frame, Viz } from './core/types';

const modules = import.meta.glob<Viz>(['./*.ts', '!./*.test.ts'], {
  eager: true,
  import: 'default',
});
const sources = import.meta.glob<string>('../../samples/Lessons/*.cs', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const PHONE = 296; // 360 px trừ lề trang và lề khung

const framesOf = (viz: Viz): Frame[][] => {
  if (viz.kind === 'actions') return viz.presets.map(({ ops }) => viz.frames(ops));
  if (viz.kind === 'steps') return viz.presets.map(({ values }) => viz.frames(values));
  return viz.presets.map(({ values }) => [viz.show({ ...viz.presets[0]!.values, ...values })]);
};

describe.each(Object.entries(modules))('%s', (_path, viz) => {
  const runs = framesOf(viz);

  test('có dữ liệu mẫu và ca đặc biệt, bước nào cũng có lời', () => {
    expect(runs.length).toBeGreaterThanOrEqual(2);
    for (const frames of runs) {
      expect(frames.length).toBeGreaterThan(0);
      for (const { note } of frames) expect(note).toMatch(/\.$/);
    }
  });

  test('vừa khung 360 px, ô đủ lớn để đọc, không trùng khóa', () => {
    for (const frames of runs) {
      const columns = columnsOf(frames);
      expect(PHONE / columns).toBeGreaterThanOrEqual(30);
      for (const { view } of frames) {
        const { nodes } = layout(view, PHONE, columns);
        expect(new Set(nodes.map((node) => node.key)).size).toBe(nodes.length);
        for (const { x, w = 0 } of nodes) {
          expect(x).toBeGreaterThanOrEqual(0);
          expect(x + w).toBeLessThanOrEqual(PHONE + 0.01);
        }
      }
    }
  });

  test('nhãn dòng code có trong samples', () => {
    const lines = runs.flat().flatMap(({ line }) => line ?? []);
    if (viz.kind === 'direct' || !viz.sample) return expect(lines).toEqual([]);
    const source = sources[`../../samples/Lessons/${viz.sample.file}.cs`]!;
    const { labels } = extract(source, viz.sample.region);
    expect(lines.length).toBeGreaterThan(0);
    for (const line of lines) expect(labels).toHaveProperty([line]);
  });
});
