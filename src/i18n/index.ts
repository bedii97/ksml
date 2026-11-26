import { isLocale, normalizeLocale, type Locale } from './config';
import { en } from './dictionaries/en';
import { tr } from './dictionaries/tr';
import type { UI } from './ui';

export * from './config';
export { local } from './types';
export type { LocalizedText } from './types';
export type { UI } from './ui';

const dictionaries: Record<Locale, UI> = { en, tr };

/**
 * Return the UI dictionary for a (possibly unvalidated) locale, normalized to
 * a supported locale.
 */
export function getUI(locale: string | Locale | undefined): UI {
  return dictionaries[normalizeLocale(locale)];
}

/**
 * Type-safe path helper: `localePath('tr', 'blog')` → `/tr/blog`.
 */
export function localePath(locale: Locale, ...segments: string[]): string {
  const base = `/${locale}`;
  const rest = segments.filter(Boolean).join('/');
  return rest ? `${base}/${rest}` : base;
}

/**
 * Swap the locale in a route path (e.g. `/tr/blog/hello` → `/en/blog/hello`),
 * preserving the trailing segments. Used by the language switcher.
 */
export function pathForLocale(locale: Locale, currentPath: string): string {
  const parts = currentPath.split('/').filter(Boolean);
  if (parts.length === 0) return `/${locale}`;
  // If the first segment is already a locale, replace it.
  if (isLocale(parts[0])) {
    parts.shift();
  }
  return `/${locale}${parts.length ? '/' + parts.join('/') : ''}`;
}
