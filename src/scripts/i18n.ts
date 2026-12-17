import { uiTranslations } from '@/data/translations';
import type { Language } from '@/types/portfolio';
import { DEFAULT_LANGUAGE, isValidLanguage } from '@/utils/i18n';

const LANG_STORAGE_KEY = 'dr_lang';

export function getActiveLanguage(): Language {
  const fromDataset = document.documentElement.dataset.lang;
  if (isValidLanguage(fromDataset)) return fromDataset;
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLanguage(stored)) return stored;
  } catch {
    // Abaikan jika localStorage diblokir browser.
  }
  return DEFAULT_LANGUAGE;
}

export function applyLanguage(lang: Language, persist = false): void {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang;

  const dictionary = uiTranslations[lang];

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    const translated = dictionary[key];
    if (typeof translated === 'string') {
      el.textContent = translated;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-lang-id][data-lang-en]').forEach((el) => {
    const value = lang === 'en' ? el.dataset.langEn : el.dataset.langId;
    if (typeof value === 'string') {
      el.textContent = value;
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
    const opts = btn.querySelectorAll<HTMLElement>('[data-lang-opt]');
    if (opts.length > 0) {
      opts.forEach((opt) => {
        opt.classList.toggle('is-active', opt.dataset.langOpt === lang);
      });
    } else {
      btn.textContent = lang === 'id' ? 'EN' : 'ID';
    }

    const label =
      lang === 'id'
        ? 'Bahasa Indonesia aktif. Klik untuk ganti ke English'
        : 'English active. Click to switch to Indonesian';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', lang === 'id' ? 'Ganti ke English' : 'Ganti ke Bahasa Indonesia');
  });

  if (persist) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia.
    }
  }

  window.dispatchEvent(new CustomEvent('dr:langchange', { detail: { lang } }));
}

export function initLanguageSwitcher(): void {
  applyLanguage(getActiveLanguage(), false);

  document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next: Language = getActiveLanguage() === 'id' ? 'en' : 'id';
      applyLanguage(next, true);
    });
  });
}