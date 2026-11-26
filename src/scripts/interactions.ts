/**
 * Micro-interactions:
 *  - 3D perspective tilt with dynamic specular sheen on `[data-tilt]`
 *  - magnetic pull physics on `[data-magnetic]`
 *  - cursor-following champagne aura + contextual reticle (desktop only)
 */

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------- tilt --------------------------------- */
function initTilt() {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'));
  if (reduce()) return;

  cards.forEach((card) => {
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let active = false;

    const sheen = card.querySelector<HTMLElement>('[data-sheen]');

    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ty = (px - 0.5) * 14;
      tx = -(py - 0.5) * 14;
      cx = px * 100;
      cy = py * 100;
      if (sheen) sheen.style.opacity = '1';
    };
    const onEnter = () => {
      active = true;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      active = false;
      tx = 0;
      ty = 0;
      if (sheen) sheen.style.opacity = '0';
    };

    function loop() {
      const cur = card.style.transform.match(/rotateX\(([-\d.]+)deg\)/);
      const cur2 = card.style.transform.match(/rotateY\(([-\d.]+)deg\)/);
      const cx0 = parseFloat(cur?.[1] ?? '0');
      const cy0 = parseFloat(cur2?.[1] ?? '0');
      const nx = cx0 + (tx - cx0) * 0.12;
      const ny = cy0 + (ty - cy0) * 0.12;
      card.style.transform = `perspective(900px) rotateX(${nx.toFixed(2)}deg) rotateY(${ny.toFixed(2)}deg) translateZ(0)`;
      if (sheen) {
        sheen.style.background = `radial-gradient(560px circle at ${cx.toFixed(1)}% ${cy.toFixed(1)}%, color-mix(in srgb, var(--accent-bright) 28%, transparent), transparent 45%)`;
      }
      if (active) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    }

    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);
  });
}

/* ----------------------------- magnetic ------------------------------- */
function initMagnetic() {
  if (reduce()) return;
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));

  els.forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || '0.35');
    let raf = 0;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      cx = e.clientX - (r.left + r.width / 2);
      cy = e.clientY - (r.top + r.height / 2);
      x = cx * strength;
      y = cy * strength;
    };
    const onEnter = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      x = 0;
      y = 0;
    };

    function loop() {
      const cur = el.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/);
      const px = parseFloat(cur?.[1] ?? '0');
      const py = parseFloat(cur?.[2] ?? '0');
      const nx = px + (x - px) * 0.2;
      const ny = py + (y - py) * 0.2;
      el.style.transform = `translate(${nx.toFixed(2)}px, ${ny.toFixed(2)}px)`;
      if (Math.abs(nx) > 0.05 || Math.abs(ny) > 0.05 || x !== 0 || y !== 0) {
        raf = requestAnimationFrame(loop);
      } else {
        el.style.transform = '';
        raf = 0;
      }
    }

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
  });
}

/* ------------------------------ cursor -------------------------------- */
function initCursor() {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  if (reduce()) return;

  const glow = document.querySelector<HTMLElement>('[data-cursor-glow]');
  const reticle = document.querySelector<HTMLElement>('[data-cursor-reticle]');
  if (!glow && !reticle) return;

  let gx = 0;
  let gy = 0;
  let rx = 0;
  let ry = 0;
  let sgx = 0;
  let sgy = 0;
  let raf = 0;

  const onMove = (e: PointerEvent) => {
    gx = e.clientX;
    gy = e.clientY;

    const target = e.target as HTMLElement | null;
    const labelEl = target?.closest<HTMLElement>('[data-cursor]');
    if (labelEl && reticle) {
      const label = labelEl.dataset.cursor;
      reticle.dataset.label = label || '';
      reticle.classList.add('is-active');
      reticle.style.width = reticle.style.height = '88px';
    } else if (reticle) {
      reticle.classList.remove('is-active');
      reticle.style.width = reticle.style.height = '34px';
    }
  };

  function loop() {
    if (glow) {
      sgx += (gx - sgx) * 0.1;
      sgy += (gy - sgy) * 0.1;
      glow.style.transform = `translate3d(${sgx}px, ${sgy}px, 0) translate(-50%, -50%)`;
    }
    if (reticle) {
      rx += (gx - rx) * 0.22;
      ry += (gy - ry) * 0.22;
      reticle.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    }
    raf = requestAnimationFrame(loop);
  }

  window.addEventListener('pointermove', onMove, { passive: true });
  raf = requestAnimationFrame(loop);

  // Hide native cursor over interactive areas to spotlight the reticle.
  document.documentElement.classList.add('has-custom-cursor');
}

export function initInteractions() {
  initTilt();
  initMagnetic();
  initCursor();
}
