import type { Block, Node } from '../layout';
import type { BucketsRow } from '../types';

const TOP = 40; // hàng "Đang xét"
const LABEL = 24;
const HEIGHT = 30;
const STEP = 36;
const NAME = 28;
const GAP = 8;
const MAX_BOX = 72;
const MAX_CHAIN = 5; // chuỗi dài nhất vẫn vừa màn 360 px

/** Bảng băm: mỗi ngăn một hàng, các khóa cùng ngăn nối thành chuỗi sang phải. */
export function bucketNodes({ id, label, incoming, buckets }: BucketsRow, width: number): Block {
  const top = incoming === false ? 0 : TOP;
  const box = Math.min(MAX_BOX, (width - NAME) / MAX_CHAIN - GAP);
  const nodes: Node[] = [
    { key: `${id}/label`, kind: 'label', x: 0, y: top + LABEL / 2 - 2, text: label },
  ];
  const tokens: Node[] = [];
  if (incoming !== false) nodes.unshift({ key: `${id}/incoming`, kind: 'label', x: 0, y: HEIGHT / 2, text: 'Đang xét' });
  if (incoming) tokens.push({ ...incoming, kind: 'token', x: 76, y: 0, w: MAX_BOX, h: HEIGHT });

  buckets.forEach(({ name, mark, chain }, at) => {
    const y = top + LABEL + at * STEP;
    nodes.push({ key: `${id}/bucket-${name}`, kind: 'name', x: 0, y, w: NAME, h: HEIGHT, text: name, mark });
    chain.forEach((cell, i) => {
      const x = NAME + GAP + i * (box + GAP);
      nodes.push({ key: `${id}/link-${name}-${i}`, kind: 'link', x, y: y + HEIGHT / 2, d: `M${-GAP} 0H0` });
      tokens.push({ ...cell, kind: 'token', x, y, w: box, h: HEIGHT });
    });
  });
  return { nodes: [...nodes, ...tokens], height: top + LABEL + buckets.length * STEP - (STEP - HEIGHT) };
}
