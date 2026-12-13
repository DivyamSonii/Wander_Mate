import { useState, useEffect, useCallback } from 'react';

export function useTheme(showToast) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('wm-theme') || 'light';
  });

  // Apply theme attribute on mount and state change
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('wm-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => {
      const nextTheme = prevTheme === 'light' ? 'dark' : 'light';
      if (typeof showToast === 'function') {
        const msg =
          nextTheme === 'dark'
            ? '🌙 Dark mode enabled'
            : '☀️ Light mode enabled';
        showToast(msg, 'info');
      }
      return nextTheme;
    });
  }, [showToast]);

  return { theme, toggleTheme };
}
