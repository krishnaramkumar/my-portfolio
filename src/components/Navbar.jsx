import { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-light-surface/85 dark:bg-dark-surface/85 border-b border-light-outline dark:border-dark-outline">
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        {/* Left: Brand */}
        <a
          href="#hero"
          className="inline-flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent rounded-sm"
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-light-accent dark:bg-dark-accent emerald-dot-glow shrink-0"
            aria-hidden="true"
          />
          <span className="font-title text-title-md tracking-tight text-light-on-surface dark:text-dark-on-surface">
            KRISHNARAMKUMAR.
          </span>
        </a>

        {/* Center: Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const id = item.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link font-body text-body-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ${
                  isActive ? 'is-active text-light-on-surface dark:text-dark-on-surface' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle & Contact CTA & Mobile Menu Button */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-light-accent dark:bg-dark-accent text-light-on-accent dark:text-dark-on-accent hover:bg-accent-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent"
          >
            <span className="font-body text-label-lg">Contact</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface px-page-margin py-gutter-md"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 font-body text-body-md transition-colors ${
                  item.href === '#contact'
                    ? 'font-semibold text-light-accent dark:text-dark-accent'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-accent dark:hover:text-dark-accent'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
