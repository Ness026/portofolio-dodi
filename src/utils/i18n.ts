import type { Language, LocalizedText } from '@/types/portfolio';

export const DEFAULT_LANGUAGE: Language = 'id';

export function getText(text: LocalizedText, lang: Language = DEFAULT_LANGUAGE): string {
  return text[lang];
}

export function isValidLanguage(value: string | null | undefined): value is Language {
  return value === 'id' || value === 'en';
}
