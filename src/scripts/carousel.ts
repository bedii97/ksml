/**
 * Hero interactive showcase carousel.
 *
 * Crossfade + scale/parallax slide transitions, an animated progress bar,
 * previous/next + dot controls, keyboard navigation, touch swipe and
 * auto-advance that pauses on hover. Progress is driven by requestAnimationFrame
 * so the bar, auto-advance and pause state stay perfectly in sync.
 */
export function initCarousel() {
  const root = document.querySelector<HTMLElement>('[data-carousel]');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-carousel-slide]'));
  const dots = Array.from(root.querySelectorAll<HTMLElement>('[data-carousel-dot]'));
  const prev = root.querySelector<HTMLElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLElement>('[data-carousel-next]');
  const bar = root.querySelector<HTMLElement>('[data-carousel-progress]');
  const count = root.querySelector<HTMLElement>('[data-carousel-count]');

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = 6500;
  let index = 0;
  let raf = 0;
  let startTime = 0;
  let paused = false;

  function render() {
    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === index);
      s.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      const inner = s.querySelector<HTMLElement>('[data-carousel-inner]');
      if (inner && i === index) {
        inner.classList.remove('is-enter');
        void inner.offsetWidth; // restart CSS animation
        inner.classList.add('is-enter');
      }
    });
    dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
    if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    if (bar) bar.style.transform = 'scaleX(0)';
  }

  function go(i: number) {
    index = (i + slides.length) % slides.length;
    render();
    startProgress();
  }

  function startProgress() {
    cancelAnimationFrame(raf);
    startTime = 0;
    if (reduce) {
      if (bar) bar.style.transform = 'scaleX(1)';
      return;
    }
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      if (bar) bar.style.transform = `scaleX(${p})`;
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        go(index + 1);
      }
    };
    raf = requestAnimationFrame(step);
  }

  function pause() {
    paused = true;
    cancelAnimationFrame(raf);
  }
  function resume() {
    paused = false;
    if (!reduce) {
      startTime = 0;
      raf = requestAnimationFrame(step);
    }
  }
  function step(ts: number) {
    if (!startTime) startTime = ts;
    const p = Math.min((ts - startTime) / duration, 1);
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (p < 1) raf = requestAnimationFrame(step);
    else go(index + 1);
  }

  prev?.addEventListener('click', () => go(index - 1));
  next?.addEventListener('click', () => go(index + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  });
  root.setAttribute('tabindex', '0');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-roledescription', 'carousel');

  // Touch / pointer swipe.
  let sx = 0;
  let sy = 0;
  root.addEventListener('pointerdown', (e) => {
    sx = e.clientX;
    sy = e.clientY;
  });
  root.addEventListener('pointerup', (e) => {
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      dx < 0 ? go(index + 1) : go(index - 1);
    }
  });

  root.addEventListener('pointerenter', pause);
  root.addEventListener('pointerleave', resume);
  root.addEventListener('focusin', pause);
  root.addEventListener('focusout', resume);

  go(0);
}
