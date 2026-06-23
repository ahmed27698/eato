import { writable } from 'svelte/store';
export type Theme = 'light' | 'dark' | 'system';

function createTheme() {
  const theme = writable<Theme>('system');
  function apply(t: Theme) {
    if (typeof document === 'undefined') return;
    const isDark = t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('eato-theme', t);
    theme.set(t);
  }
  function init() {
    if (typeof localStorage === 'undefined') return;
    const saved = (localStorage.getItem('eato-theme') as Theme) || 'light';
    apply(saved);
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (localStorage.getItem('eato-theme') === 'system') apply('system');
    });
  }
  return { theme, apply, init };
}
export const themeStore = createTheme();
