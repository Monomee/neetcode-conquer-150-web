import { expect, test } from 'vitest';
import { InputError } from './core/input';
import type { DirectViz, Values, Viz } from './core/types';

const files = import.meta.glob<Viz>(['./*.ts', '!./*.test.ts'], { eager: true, import: 'default' });

// rỗng, một phần tử, trùng nhau, số âm, chữ
const PROBES = ['', '0', '1', '5', '-3', '2, 2, 2', 'a', 'aaa', 'x!y'];

/** Như player.ts: hai mép của đoạn được co vào trong dữ liệu trước khi vẽ. */
function show(viz: DirectViz, values: Values) {
  if (!viz.range) return viz.show(values);
  const { start, end, size } = viz.range;
  const right = Math.min(Math.max(0, size(values) - 1), Number(values[end.id]));
  return viz.show({ ...values, [start.id]: String(Math.min(right, Number(values[start.id]))), [end.id]: String(right) });
}

/** Nhập gì thì cũng phải ra hình đọc được, hoặc báo lỗi ở đúng một ô nhập có thật. */
for (const [file, viz] of Object.entries(files)) {
  if (viz.kind === 'actions' || !viz.inputs.length) continue;
  test(file, () => {
    const cases = viz.presets.flatMap((preset) => {
      const values = { ...viz.presets[0]!.values, ...preset.values };
      return [
        values,
        ...PROBES.map((probe) => ({ ...values, ...Object.fromEntries(viz.inputs.map(({ id }) => [id, probe])) })),
        ...viz.inputs.flatMap(({ id }) => PROBES.map((probe) => ({ ...values, [id]: probe }))),
      ];
    });
    for (const values of cases) {
      const at = JSON.stringify(values);
      try {
        const frames = viz.kind === 'steps' ? viz.frames(values) : [show(viz, values)];
        expect(frames.length, at).toBeGreaterThan(0);
        for (const frame of frames) {
          expect(frame.note.trim(), at).not.toBe('');
          expect(JSON.stringify(frame), at).not.toMatch(/undefined|NaN|Infinity|\[object/);
        }
      } catch (error) {
        if (!(error instanceof InputError)) throw new Error(`${at}: ${(error as Error).message}`, { cause: error });
        expect(viz.inputs.map(({ id }) => id), at).toContain(error.field);
        expect(error.message.trim(), at).not.toBe('');
      }
    }
  });
}
