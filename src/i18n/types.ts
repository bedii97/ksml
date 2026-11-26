import type { Locale } from './config';

/**
 * A localized string map. Keys are locale codes; the object can be extended
 * with new languages without touching consumers — `local()` resolves through a
 * fallback chain when a key is absent.
 */
export type LocalizedText = Partial<Record<Locale | string, string>>;

/**
 * Resolve a `LocalizedText` for the active locale with a graceful fallback.
 * Adding a language means adding a key to these objects and a locale to
 * `src/i18n/config.ts` — nothing else.
 */
export function local(
  locale: Locale,
  text: LocalizedText | string | undefined,
): string {
  if (text == null) return '';
  if (typeof text === 'string') return text;

  const chain: string[] = [
    locale,
    ...(['en', 'tr'] as const).filter((l) => l !== locale),
  ];

  for (const l of chain) {
    const v = text[l];
    if (v) return v;
  }
  return Object.values(text).find(Boolean) ?? '';
}
