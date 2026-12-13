import React from 'react';
import ThemeSwitch from './ThemeSwitch';

function Navbar({ theme, toggleTheme }) {
  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#" className="logo">
          <span className="logo-icon">🌍</span> WanderMate
        </a>
        <div className="nav-right">
          <div className="nav-tagline">
            <i
              className="fa-solid fa-compass fa-spin-pulse"
              style={{ '--fa-animation-duration': '6s' }}
            ></i>{' '}
            Smart Travel Companion
          </div>
          {/* Dark / Light Mode Switch Component */}
          <div id="theme-toggle-root">
            <ThemeSwitch theme={theme} toggleTheme={toggleTheme} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
