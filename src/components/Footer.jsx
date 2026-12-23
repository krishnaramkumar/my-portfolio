export default function Footer() {
  return (
    <footer className="border-t border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface">
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-body text-body-sm text-light-muted dark:text-dark-muted text-center sm:text-left">
          © 2026 KRISHNARAMKUMAR. B. All Rights Reserved.
        </p>
        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-gutter-lg font-body text-body-sm"
        >
          <a
            href="#about"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-accent dark:hover:text-dark-accent transition-colors"
          >
            About
          </a>
          <a
            href="#projects"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-accent dark:hover:text-dark-accent transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-accent dark:hover:text-dark-accent transition-colors"
          >
            Contact
          </a>
          <a
            href="#hero"
            className="font-medium text-light-accent dark:text-dark-accent hover:underline"
          >
            Back to Top ↑
          </a>
        </nav>
      </div>
    </footer>
  );
}
