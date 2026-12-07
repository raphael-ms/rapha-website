import { useState, useEffect } from 'react';
import { track } from '../lib/analytics';

export type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    // Prerendering runs without a DOM; the client re-renders from scratch anyway.
    if (typeof document === 'undefined') return 'dark';
    // index.html sets this before first paint to avoid a theme flash.
    const fromDom = document.documentElement.getAttribute('data-theme');
    if (fromDom === 'light' || fromDom === 'dark') return fromDom;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    track('theme_toggle', { theme: next });
    setTheme(next);
  };

  return { theme, toggle };
}
