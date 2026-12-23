import { useEffect, useState } from 'react';
import { ArrowDown, FileText, MessageCircle } from 'lucide-react';
import profilePhoto from '../assets/profile.jpeg';

const PHRASES = [
  'Aspiring Business Professional',
  'Technology Enthusiast',
  'Future Business Analyst',
];

const STATS = [
  { value: '15 Days', label: 'Internship Experience', accent: false },
  { value: 'B.Com', label: 'Degree', accent: false },
  { value: '7+', label: 'Core & Soft Skills', accent: true },
  { value: '2027', label: 'Graduation', accent: false },
];

export default function Hero({ onOpenResume }) {
  const [typedText, setTypedText] = useState(PHRASES[0]);

  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = PHRASES[0].length;
    let deleting = false;
    let timeoutId;

    const tick = () => {
      const current = PHRASES[phraseIdx];
      if (!deleting) {
        charIdx += 1;
        if (charIdx > current.length) {
          deleting = true;
          timeoutId = setTimeout(tick, 1800);
          return;
        }
      } else {
        charIdx -= 1;
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
        }
      }

      setTypedText(PHRASES[phraseIdx].slice(0, charIdx));
      timeoutId = setTimeout(tick, deleting ? 35 : 65);
    };

    timeoutId = setTimeout(tick, 1800);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section
      id="hero"
      className="py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
    >
      {/* Left Column */}
      <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
        {/* Outlined Green Badge */}
        <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-accent dark:border-dark-accent text-light-accent dark:text-dark-accent">
          <span
            className="w-2 h-2 rounded-full bg-light-accent dark:bg-dark-accent"
            aria-hidden="true"
          />
          <span className="font-body text-label-sm uppercase">OPEN TO OPPORTUNITIES</span>
        </div>

        {/* Main Headline */}
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-display text-headline-lg-mobile sm:text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Hi, I&apos;m{' '}
            <span className="text-light-accent dark:text-dark-accent">KRISHNARAMKUMAR.</span>
          </h1>

          {/* Animated Terminal-style Subtitle */}
          <div className="flex items-center gap-gutter-sm font-title text-title-md md:text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant min-h-[28px]">
            <span className="text-light-accent dark:text-dark-accent font-bold select-none">_</span>
            <span className="text-light-on-surface dark:text-dark-on-surface">
              B.Com Computer Applications Student
            </span>
            <span className="text-light-muted dark:text-dark-muted hidden sm:inline">|</span>
            <span className="text-light-accent dark:text-dark-accent hidden sm:inline">
              {typedText}
            </span>
            <span
              className="w-2 h-5 bg-light-accent dark:bg-dark-accent animate-pulse hidden sm:inline-block"
              aria-hidden="true"
            />
          </div>

          {/* Mobile rotator fallback */}
          <div className="sm:hidden flex items-center gap-gutter-xs font-title text-title-md text-light-accent dark:text-dark-accent min-h-[24px]">
            <span>{typedText}</span>
            <span
              className="w-2 h-4 bg-light-accent dark:bg-dark-accent animate-pulse"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Introduction */}
        <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
          I&apos;m a motivated B.Com Computer Applications student with a foundation in business
          operations, accounting, computer applications and documentation. I enjoy learning new
          technologies, solving problems and developing practical skills to contribute to
          professional organisations.
        </p>

        {/* Three CTA Buttons */}
        <div className="flex flex-wrap items-center gap-gutter-md w-full sm:w-auto">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-accent dark:bg-dark-accent text-light-on-accent dark:text-dark-on-accent hover:bg-accent-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent"
          >
            <span className="font-body text-label-lg">View My Projects</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent"
          >
            <FileText className="w-4 h-4 text-light-accent dark:text-dark-accent" aria-hidden="true" />
            <span className="font-body text-label-lg">Resume Summary</span>
          </button>

          <a
            href="https://wa.me/918778282738?text=Hello%20Krishnaramkumar%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent"
          >
            <MessageCircle
              className="w-4 h-4 text-light-accent dark:text-dark-accent shrink-0"
              aria-hidden="true"
            />
            <span className="font-body text-label-lg">Let&apos;s Talk</span>
          </a>
        </div>

        {/* Statistics Strip */}
        <div className="w-full pt-gutter-lg border-t border-light-outline dark:border-dark-outline grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-gutter-xs ${
                index < STATS.length - 1
                  ? 'sm:pr-gutter-md sm:border-r sm:border-light-outline sm:dark:border-dark-outline'
                  : ''
              }`}
            >
              <span
                className={`font-stat text-stat-lg tabular-nums ${
                  stat.accent
                    ? 'text-light-accent dark:text-dark-accent'
                    : 'text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {stat.value}
              </span>
              <span className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Supplied Profile Portrait Frame */}
      <div className="lg:col-span-5 flex justify-center lg:justify-end">
        <div className="w-full max-w-sm rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-accent/40 dark:border-dark-accent/40 portrait-frame-glow p-gutter-md flex flex-col gap-gutter-md">
          <div className="relative aspect-[4/5] w-full rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline dark:border-dark-outline overflow-hidden">
            {/* Studio Corner Markers */}
            <span
              className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-light-accent dark:border-dark-accent z-10 pointer-events-none"
              aria-hidden="true"
            />
            <span
              className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-light-accent dark:border-dark-accent z-10 pointer-events-none"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-light-accent dark:border-dark-accent z-10 pointer-events-none"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-light-accent dark:border-dark-accent z-10 pointer-events-none"
              aria-hidden="true"
            />

            <img
              src={profilePhoto}
              alt="Portrait of KRISHNARAMKUMAR. B"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Bottom Caption & Green Status Badge */}
          <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                KRISHNARAMKUMAR. B
              </span>
              <span className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                Sivakasi, Tamil Nadu, India
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-accent-container dark:bg-dark-accent-container border border-light-accent/40 dark:border-dark-accent/40 text-light-on-accent-container dark:text-dark-on-accent-container font-label text-label-sm uppercase shrink-0">
              <span
                className="w-1.5 h-1.5 rounded-full bg-light-accent dark:bg-dark-accent"
                aria-hidden="true"
              />
              OPEN TO WORK
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
