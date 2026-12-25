import type { Block, Node } from './layout';

const NS = 'http://www.w3.org/2000/svg';
type Drawn = { g: SVGGElement; x: number; y: number };
const drawn = new WeakMap<SVGSVGElement, Map<string, Drawn>>();

const make = (parent: Element, tag: string, className?: string) => {
  const element = document.createElementNS(NS, tag);
  if (className) element.setAttribute('class', className);
  return parent.appendChild(element);
};

function create(svg: SVGSVGElement, { key, kind, w, row, d }: Node): SVGGElement {
  const g = make(svg, 'g', kind) as SVGGElement;
  g.dataset.key = key;
  if (row) g.dataset.row = row;
  if (w !== undefined) make(g, 'rect');
  make(g, d === undefined ? 'text' : 'path');
  if (kind === 'token') {
    make(g, 'path', 'tick');
    make(g, 'path', 'slash');
  }
  return g;
}

function fill(g: SVGGElement, { w, h, text = '', mark, pulse, d, round }: Node) {
  if (mark) g.dataset.mark = mark;
  else delete g.dataset.mark;
  if (d !== undefined) return g.firstElementChild!.setAttribute('d', d);
  const label = g.querySelector('text')!;
  if (label.textContent !== text) label.textContent = text;
  g.classList.remove('pulse');
  if (w === undefined || h === undefined) return;

  const rect = g.querySelector('rect')!;
  rect.setAttribute('width', String(w));
  rect.setAttribute('height', String(h));
  rect.setAttribute('rx', String(round ? h / 2 : 0));
  label.setAttribute('x', String(w / 2));
  label.setAttribute('y', String(h / 2));
  const fit = (w - 16) / (0.6 * text.length); // chữ đều nét rộng khoảng 0,6 cỡ chữ
  label.style.fontSize = `${Math.max(13, Math.min(18, w * 0.42, fit))}px`;
  g.querySelector('.tick')?.setAttribute('d', `M${w - 10} 5.5l2.5 2.5 4.5-5.5`);
  g.querySelector('.slash')?.setAttribute('d', `M4 ${h - 4}L${w - 4} 4`);
  if (pulse) {
    g.getBoundingClientRect(); // ép tính lại, để nhấp nháy chạy lại dù khung trước cũng nhấp nháy
    g.classList.add('pulse');
  }
}

/** Vẽ một khung. Phần tử trùng khóa với khung trước thì trượt sang chỗ mới (transition trong CSS). */
export function draw(svg: SVGSVGElement, { nodes }: Block, width: number, height: number) {
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.style.height = `${height}px`;
  const before = drawn.get(svg) ?? new Map<string, Drawn>();
  const after = new Map<string, Drawn>();
  const place = (g: SVGGElement, { x, y }: { x: number; y: number }) =>
    (g.style.transform = `translate(${x}px, ${y}px)`);

  for (const node of nodes) {
    let g = before.get(node.key)?.g;
    if (g && !g.classList.contains(node.kind)) {
      g.remove(); // cùng khóa nhưng đổi kiểu thì phải vẽ lại
      g = undefined;
    }
    if (!g) {
      g = create(svg, node);
      const origin = node.from && before.get(node.from);
      if (origin) {
        place(g, origin);
        g.getBoundingClientRect(); // chốt vị trí xuất phát trước khi bay
      }
    }
    fill(g, node);
    place(g, node);
    after.set(node.key, { g, x: node.x, y: node.y });
  }
  for (const [key, { g }] of before) if (!after.has(key)) g.remove();
  drawn.set(svg, after);
}
