'use client';

import { useEffect, useState } from 'react';
import { THEME_STORAGE_KEY } from '@/lib/theme';

export default function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const nav = document.querySelector('.nav');
    const handleNavScroll = () => {
      if (!nav) return;
      nav.classList.toggle('nav-scrolled', window.pageYOffset > 50);
    };
    handleNavScroll();
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleNavScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-content">
          <a href="#top" className="logo" aria-label="Scroll to top" onClick={closeMenu}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" className="logo-icon" />
            <span>Modulr</span>
          </a>
          <div className={`nav-links${isMobileMenuOpen ? ' active' : ''}`}>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#process" onClick={closeMenu}>Process</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#contact" className="btn-primary" onClick={closeMenu}>Get a free website audit</a>
          </div>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-label="Toggle light and dark theme"
              onClick={() => {
                const root = document.documentElement;
                const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
                root.setAttribute('data-theme', next);
                root.style.colorScheme = next;
                try {
                  localStorage.setItem(THEME_STORAGE_KEY, next);
                } catch {
                  // Private mode can block storage. The theme still switches for this visit.
                }
              }}
            >
              <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 3v1.5M12 19.5V21M4.5 12H3M21 12h-1.5M6.2 6.2l1.1 1.1M16.7 16.7l1.1 1.1M17.8 6.2l-1.1 1.1M7.3 16.7l-1.1 1.1" />
              </svg>
              <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M16.5 13.5A6.5 6.5 0 0 1 10.5 4 7 7 0 1 0 20 13.2a6.4 6.4 0 0 1-3.5.3z" />
              </svg>
            </button>
            <button
              className={`mobile-menu-toggle${isMobileMenuOpen ? ' active' : ''}`}
              aria-label="Toggle menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
