import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Locale code from `<html lang>` for number formatting. */
const docLocale = () => document.documentElement.lang || 'en';

/* ------------------------------ smooth scroll ------------------------- */
function initLenis(): Lenis | null {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
    wheelMultiplier: 1,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Smooth-scroll in-page anchor links.
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, {
        offset: -88,
        duration: 1.4,
      });
    });
  });

  return lenis;
}

/* ------------------------------- reveals ------------------------------ */
function initReveals() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    const variant = el.dataset.reveal;
    const from =
      variant === 'fade'
        ? { opacity: 0 }
        : variant === 'scale'
          ? { opacity: 0, scale: 0.94 }
          : { opacity: 0, y: 28 };
    gsap.fromTo(el, from, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Masked line-by-line typography reveals.
  gsap.utils.toArray<HTMLElement>('.mask-line > span').forEach((el, i) => {
    gsap.to(el, {
      yPercent: 0,
      duration: 1.15,
      delay: (i % 3) * 0.08,
      ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // Staggered groups.
  gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
    gsap.fromTo(
      items,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 82%', once: true },
      },
    );
  });
}

/* ------------------------------- scramble ----------------------------- */
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*+<>/\\';

function initScramble() {
  gsap.utils.toArray<HTMLElement>('[data-scramble]').forEach((el) => {
    const final = el.dataset.scramble ?? el.textContent ?? '';
    const proxy = { p: 0 };
    gsap.to(proxy, {
      p: 1,
      duration: 1.15,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate() {
        const reveal = Math.floor(proxy.p * final.length);
        let out = '';
        for (let i = 0; i < final.length; i++) {
          if (i < reveal || final[i] === ' ') out += final[i];
          else out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
        el.textContent = out;
      },
      onComplete() {
        el.textContent = final;
      },
    });
  });
}

/* ------------------------------ counters ------------------------------ */
function initCounters() {
  const fmt = new Intl.NumberFormat(docLocale());
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count || '0');
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const proxy = { v: 0 };
    gsap.to(proxy, {
      v: target,
      duration: 1.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate() {
        el.textContent = prefix + fmt.format(Math.round(proxy.v)) + suffix;
      },
      onComplete() {
        el.textContent = prefix + fmt.format(target) + suffix;
      },
    });
  });
}

/* ------------------------------- marquee ------------------------------ */
function initMarquee() {
  gsap.utils.toArray<HTMLElement>('[data-marquee]').forEach((band) => {
    const track = band.querySelector<HTMLElement>('[data-marquee-track]');
    if (!track) return;
    // Duplicate content for a seamless loop.
    track.innerHTML += track.innerHTML;
    gsap.to(track, {
      xPercent: -50,
      ease: 'none',
      duration: 36,
      repeat: -1,
    });
  });
}

/* -------------------------- journey progress -------------------------- */
function initJourney() {
  gsap.utils.toArray<HTMLElement>('[data-journey]').forEach((section) => {
    const line = section.querySelector<HTMLElement>('[data-journey-progress]');
    if (!line) return;
    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        transformOrigin: 'top center',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          end: 'bottom 60%',
          scrub: 0.6,
        },
      },
    );
  });
}

/* ---------------------------- header state ---------------------------- */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/**
 * Entry point for the scroll/motion engine. Returns the Lenis instance for
 * consumers that need it (e.g. carousel crossfade scroll choreography).
 */
export function initMotion(): Lenis | null {
  initHeader();
  if (reduce()) return null;
  const lenis = initLenis();
  initReveals();
  initScramble();
  initCounters();
  initMarquee();
  initJourney();

  // Recalculate trigger positions once fonts and late assets settle.
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  return lenis;
}
