import React from 'react';

function ThemeSwitch({ theme, toggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <div className="theme-switch-wrapper">
      <span className="switch-icon switch-icon-sun" title="Light Mode">
        ☀️
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Toggle dark/light mode"
        className={`toggle-switch ${isDark ? 'checked' : ''}`}
        onClick={toggleTheme}
      >
        <span className="toggle-switch-thumb">
          <i className={isDark ? 'fa-solid fa-moon' : 'fa-solid fa-sun'}></i>
        </span>
      </button>
      <span className="switch-icon switch-icon-moon" title="Dark Mode">
        🌙
      </span>
    </div>
  );
}

export default ThemeSwitch;
