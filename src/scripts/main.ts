/**
 * Client entry point — orchestrates theme, motion, interactions, the hero
 * carousel and the Three.js scene. Imported once by BaseLayout.
 */
import { initMotion } from './motion';
import { initInteractions } from './interactions';
import { initCarousel } from './carousel';

const THEME_KEY = 'ks-theme';

function initThemeToggle() {
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const root = document.documentElement;
      const isDark = root.classList.toggle('dark');
      root.style.colorScheme = isDark ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
      } catch {
        /* storage unavailable — theme still toggles for the session */
      }
    });
  });
}

async function initHero() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
  if (!canvas) return;
  try {
    // Three.js is heavy — code-split it so non-hero pages never download it.
    const { initHeroScene } = await import('./three-scene');
    initHeroScene(canvas);
  } catch {
    /* WebGL unavailable — the gradient hero remains fully functional */
  }
}

function boot() {
  initThemeToggle();
  initMotion();
  initInteractions();
  initCarousel();
  initHero();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
