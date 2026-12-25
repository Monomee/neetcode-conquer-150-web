import { expect, test } from 'vitest';
import kruskal from './kruskal';

test('cạnh khép vòng bị loại', () => {
  const frames = kruskal.frames({ links: '0-1:3, 1-2:1, 0-2:2' });
  expect(frames.at(-1)!.vars!['Trả về']).toBe(3);
  expect(frames.filter(({ line }) => line === 'skip')).toHaveLength(1);
  expect(kruskal.frames({ links: '0-1:2, 2-3:1' }).at(-1)!.vars!['Trả về']).toBe(-1);
});
