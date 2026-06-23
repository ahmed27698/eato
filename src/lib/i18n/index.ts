import { en } from './en';
import { ar } from './ar';
import { writable, derived } from 'svelte/store';

export type Locale = 'en' | 'ar';
export const translations = { en, ar };

function createI18n() {
  const locale = writable<Locale>('en');
  const t = derived(locale, ($locale) => translations[$locale]);
  function setLocale(l: Locale) {
    locale.set(l);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = l;
      document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
      localStorage.setItem('eato-locale', l);
    }
  }
  function initLocale() {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('eato-locale') as Locale | null;
      if (saved && (saved === 'en' || saved === 'ar')) setLocale(saved);
    }
  }
  return { locale, t, setLocale, initLocale };
}

export const i18n = createI18n();
