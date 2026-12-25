import { draw } from './draw';
import { InputError } from './input';
import { columnsOf, layout } from './layout';
import type { DirectViz, Frame, Values, Viz } from './types';

const loaders = import.meta.glob<Viz>(['../*.ts', '!../*.test.ts'], { import: 'default' });

/** Điều khiển một khung minh họa. Khung HTML do Viz.astro dựng sẵn. */
class LessonViz extends HTMLElement {
  private viz!: Viz;
  private frames: Frame[] = [];
  private index = 0;
  private timer = 0;
  private ops: string[] = [];
  private values: Values = {};
  private columns = 1;

  private find<T extends Element = HTMLElement>(selector: string) {
    return this.querySelector<T>(selector)!;
  }
  private button(action: string) {
    return this.find<HTMLButtonElement>(`[data-do="${action}"]`);
  }

  async connectedCallback() {
    if (this.viz) return;
    this.viz = await loaders[`../${this.dataset.name}.ts`]!();
    this.listen();
    if (this.viz.kind === 'actions') this.setFrames(this.viz.frames([]));
    else this.use(this.viz.presets[0]!.values);

    let width = 0;
    new ResizeObserver(([entry]) => {
      if (entry!.contentRect.width === width) return;
      width = entry!.contentRect.width;
      this.paint(false);
    }).observe(this.find('.stage'));
  }

  private listen() {
    this.addEventListener('click', ({ target }) => {
      const button = (target as Element).closest('button');
      if (!button) return;
      const { do: action, preset, op } = button.dataset;
      if (action === 'play') this.timer ? this.stop() : this.play();
      else if (action === 'reset') this.reset();
      else if (action === 'back') this.go(this.index - 1);
      else if (action === 'next') this.go(this.index + 1);
      else if (preset) this.usePreset(Number(preset));
      else if (op) this.act(op);
    });

    this.find('form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const typed = Object.fromEntries(new FormData(event.target as HTMLFormElement));
      if (this.use({ ...this.values, ...(typed as Values) })) this.play();
    });

    this.find('[data-scrub]')?.addEventListener('input', ({ target }) =>
      this.go(Number((target as HTMLInputElement).value)),
    );

    const { viz } = this;
    if (viz.kind !== 'actions' && viz.pick) {
      const { pick } = viz;
      const hover = viz.kind === 'direct' && viz.hover;
      this.find('svg').addEventListener(hover ? 'pointerover' : 'click', ({ target }) => {
        const key = (target as Element).closest<SVGGElement>('g.token')?.dataset.key;
        const values = key && pick(this.values, key);
        if (!values) return;
        this.fillForm(values);
        this.use(values);
      });
    }

    if (viz.kind === 'direct') {
      const { range, sliders = [] } = viz;
      if (range) this.listenRange(range);
      for (const { id, stops } of sliders) {
        this.find(`[data-slider="${id}"]`).addEventListener('input', ({ target }) =>
          this.use({ ...this.values, [id]: String(stops[Number((target as HTMLInputElement).value)]) }),
        );
      }
      return;
    }
    this.find('.stage').addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'ArrowRight') this.go(this.index + 1);
      else if (event.key === 'ArrowLeft') this.go(this.index - 1);
      else if (event.key === ' ') this.timer ? this.stop() : this.play();
      else return;
      event.preventDefault();
    });
  }

  /** Kéo trên hình hoặc dùng hai thanh trượt đều đổi cùng một đoạn. */
  private listenRange({ row, start, end }: NonNullable<DirectViz['range']>) {
    const select = (from: number, to: number) =>
      this.use({ ...this.values, [start.id]: String(from), [end.id]: String(to) });

    for (const input of this.querySelectorAll<HTMLInputElement>('[data-edge]')) {
      input.addEventListener('input', () => {
        const value = Number(input.value);
        // Mép này đi quá mép kia thì đẩy mép kia theo.
        if (input.dataset.edge === start.id) select(value, Math.max(value, Number(this.values[end.id])));
        else select(Math.min(value, Number(this.values[start.id])), value);
      });
    }

    const svg = this.find<SVGSVGElement>('svg');
    const slotAt = (x: number) => {
      const distances = [...svg.querySelectorAll(`[data-row="${row}"]`)].map((slot) => {
        const box = slot.getBoundingClientRect();
        return Math.abs(box.x + box.width / 2 - x);
      });
      return distances.indexOf(Math.min(...distances));
    };
    let anchor = -1;
    svg.addEventListener('pointerdown', (event) => {
      anchor = slotAt(event.clientX);
      if (anchor < 0) return;
      svg.setPointerCapture(event.pointerId);
      select(anchor, anchor);
    });
    svg.addEventListener('pointermove', (event) => {
      if (anchor < 0) return;
      const slot = slotAt(event.clientX);
      select(Math.min(anchor, slot), Math.max(anchor, slot));
    });
    const release = () => (anchor = -1);
    svg.addEventListener('pointerup', release);
    svg.addEventListener('pointercancel', release);
  }

  /** Nạp dữ liệu mới. Dữ liệu sai thì báo cạnh ô nhập, giữ hình cũ và trả về false. */
  private use(values: Values): boolean {
    const { viz } = this;
    if (viz.kind === 'actions') return false;
    const error = this.find('[data-error]');
    for (const input of this.querySelectorAll('[aria-invalid]')) input.removeAttribute('aria-invalid');
    if (error) error.textContent = '';
    try {
      if (viz.kind === 'steps') {
        this.values = values;
        this.setFrames(viz.frames(values));
      } else {
        this.values = values;
        if (viz.range) this.syncRange(viz.range);
        viz.sliders?.forEach((slider) => this.syncSlider(slider));
        this.querySelectorAll('[data-preset]').forEach((button, i) => {
          const chosen = Object.entries(viz.presets[i]!.values).every(([key, value]) => this.values[key] === value);
          button.setAttribute('aria-pressed', String(chosen));
        });
        this.setFrames([viz.show(this.values)]);
      }
      return true;
    } catch (problem) {
      if (!(problem instanceof InputError)) throw problem;
      error.textContent = problem.message;
      this.find(`[name="${problem.field}"]`)?.setAttribute('aria-invalid', 'true');
      return false;
    }
  }

  /** Co hai mép vào trong dữ liệu đang có, rồi chỉnh hai thanh trượt cho khớp. */
  private syncRange({ start, end, size }: NonNullable<DirectViz['range']>) {
    const count = size(this.values);
    const last = Math.max(0, count - 1);
    const right = Math.min(last, Number(this.values[end.id]));
    const left = Math.min(right, Number(this.values[start.id]));
    this.values = { ...this.values, [start.id]: String(left), [end.id]: String(right) };
    for (const input of this.querySelectorAll<HTMLInputElement>('[data-edge]')) {
      input.max = String(last);
      input.value = this.values[input.dataset.edge!]!;
      input.disabled = count === 0;
      input.nextElementSibling!.textContent = input.value;
    }
  }

  private syncSlider({ id, stops }: NonNullable<DirectViz['sliders']>[number]) {
    const input = this.find<HTMLInputElement>(`[data-slider="${id}"]`);
    const value = Number(this.values[id]);
    input.value = String(stops.indexOf(value));
    input.setAttribute('aria-valuetext', String(value));
    input.nextElementSibling!.textContent = value.toLocaleString('vi');
  }

  private usePreset(at: number) {
    const { viz } = this;
    if (viz.kind === 'actions') {
      this.ops = [...viz.presets[at]!.ops];
      this.setFrames(viz.frames(this.ops));
    } else {
      const values = { ...this.values, ...viz.presets[at]!.values };
      this.fillForm(values);
      this.use(values);
    }
    if (viz.kind !== 'direct') this.play();
  }

  private fillForm(values: Values) {
    for (const [name, value] of Object.entries(values)) {
      const input = this.find<HTMLInputElement>(`form [name="${name}"]`);
      if (input) input.value = value;
    }
  }

  private act(op: string) {
    if (this.viz.kind !== 'actions') return;
    const reason = this.viz.blocked(this.ops, op);
    this.find('[data-error]').textContent = reason ?? '';
    if (reason) return;
    const firstNew = this.viz.frames(this.ops).length;
    this.ops.push(op);
    this.setFrames(this.viz.frames(this.ops), firstNew);
    if (firstNew < this.frames.length - 1) this.play();
  }

  private reset() {
    this.stop();
    if (this.viz.kind === 'actions') {
      this.ops = [];
      this.find('[data-error]').textContent = '';
      this.setFrames(this.viz.frames([]));
    } else this.go(0);
  }

  private setFrames(frames: Frame[], index = 0) {
    this.stop();
    this.frames = frames;
    this.columns = columnsOf(frames);
    this.show(index);
  }

  /** Người học tự chuyển bước thì ngừng chạy tự động. */
  private go(index: number) {
    this.stop();
    if (index >= 0 && index < this.frames.length) this.show(index);
  }

  private play() {
    if (this.frames.length < 2) return;
    if (this.index === this.frames.length - 1) this.show(0);
    const tick = () => {
      this.show(this.index + 1);
      this.timer = 0;
      if (this.index < this.frames.length - 1) this.schedule(tick);
      this.updateControls();
    };
    this.schedule(tick);
    this.updateControls();
  }
  private schedule(tick: () => void) {
    this.timer = window.setTimeout(tick, Number(this.find<HTMLSelectElement>('[data-speed]').value));
  }
  private stop() {
    clearTimeout(this.timer);
    this.timer = 0;
    this.updateControls();
  }

  private show(index: number) {
    this.index = index;
    const { note, vars = {}, line } = this.frames[index]!;
    this.find('.note').textContent = note;
    this.find('.vars').replaceChildren(
      ...Object.entries(vars).map(([name, value]) => {
        const item = document.createElement('div');
        const term = Object.assign(document.createElement('dt'), { textContent: name });
        const detail = Object.assign(document.createElement('dd'), { textContent: String(value) });
        item.append(term, detail);
        return item;
      }),
    );
    this.highlight(line);
    this.paint(true);
    this.updateControls();
  }

  private highlight(line?: string) {
    const pre = this.find('pre');
    if (!pre) return;
    pre.querySelector('.active')?.classList.remove('active');
    const active = line && pre.querySelector<HTMLElement>(`[data-line="${line}"]`);
    if (!active) return;
    active.classList.add('active');
    // Chỉ cuộn trong khung code, không kéo cả trang theo.
    const offset = active.getBoundingClientRect().top - pre.getBoundingClientRect().top;
    if (offset < 0 || offset > pre.clientHeight - 48) {
      pre.scrollTop += offset - pre.clientHeight / 3;
    }
  }

  private paint(animate: boolean) {
    const svg = this.find<SVGSVGElement>('svg');
    const width = this.find('.stage').clientWidth;
    const frame = this.frames[this.index];
    if (!frame || !width) return;
    svg.classList.toggle('still', !animate);
    // Chiều cao lấy theo khung cao nhất để nút bấm bên dưới không nhảy.
    const heights = this.frames.map(({ view }) => layout(view, width, this.columns).height);
    draw(svg, layout(frame.view, width, this.columns), width, Math.max(...heights));
  }

  private updateControls() {
    const scrub = this.find<HTMLInputElement>('[data-scrub]');
    if (!scrub) return;
    const last = this.frames.length - 1;
    scrub.max = String(last);
    scrub.value = String(this.index);
    scrub.setAttribute('aria-valuetext', `Bước ${this.index + 1} trên ${last + 1}`);
    this.find('.position').textContent = `${this.index + 1}/${last + 1}`;
    this.button('back').disabled = this.index === 0;
    this.button('next').disabled = this.index === last;
    this.button('play').disabled = last === 0;
    this.button('play').textContent = this.timer ? 'Dừng' : 'Chạy';
  }
}

customElements.define('lesson-viz', LessonViz);
