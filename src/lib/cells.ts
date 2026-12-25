import type { Progress } from './progress';

/** Tô các dãy ô tiến độ trên trang (Cells.astro). */
export function paintCells(progress: Progress, nextId?: string) {
  for (const cell of document.querySelectorAll<HTMLElement>('[data-cell]')) {
    const id = cell.dataset.cell!;
    const entry = progress[id];
    if (entry) cell.dataset.status = entry.status;
    else delete cell.dataset.status;
    cell.toggleAttribute('data-next', id === nextId);
  }
}
