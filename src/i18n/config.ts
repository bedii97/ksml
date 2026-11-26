/**
 * i18n configuration.
 *
 * Adding a new language later (e.g. `de`, `ru`, `ar`, `fr`) requires only:
 *   1. adding the code to `locales` below (and, for RTL, to `rtlLocales`),
 *   2. adding a matching `src/i18n/dictionaries/<code>.ts` UI dictionary,
 *   3. adding localized `locale`/`LocalizedText` entries to the content
 *      collections and `src/data/*` files.
 * No layouts or components need to change.
 */

export const locales = ['tr', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'tr';

/** Locales that should render right-to-left. */
export const rtlLocales: readonly string[] = ['ar'];

/** Human-readable, self-labelled locale names for the language switcher. */
export const localeLabels: Record<Locale, string> = {
  tr: 'TR',
  en: 'EN',
};

/** Native, full language names (useful for the blog language toggle / meta). */
export const localeNames: Record<Locale, string> = {
  tr: 'Türkçe',
  en: 'English',
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function normalizeLocale(value: string | undefined | null): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function isRtl(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}

/**
 * Map an active locale to its fallback chain. Used by `local()` to resolve a
 * `LocalizedText` object safely even when a string is missing for a locale.
 */
export function localeChain(locale: Locale): Locale[] {
  return locale === 'en' ? ['en', 'tr'] : ['tr', 'en'];
}
