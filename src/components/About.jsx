import { Landmark, Monitor, TrendingUp } from 'lucide-react';

const PILLARS = [
  {
    title: 'BUSINESS KNOWLEDGE',
    description: 'Accounting fundamentals, business operations and documentation.',
    Icon: Landmark,
  },
  {
    title: 'DIGITAL SKILLS',
    description: 'MS Office, MS Word, MS Excel and computer applications.',
    Icon: Monitor,
  },
  {
    title: 'PERSONAL DEVELOPMENT',
    description: 'Teamwork, communication, adaptability and quick learning.',
    Icon: TrendingUp,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-section-sm md:py-section-lg border-t border-light-outline dark:border-dark-outline reveal"
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent">
          01 / ABOUT
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          A little about me.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Left Card */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline">
          <div className="flex flex-col gap-gutter-md font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            <p>
              I&apos;m{' '}
              <strong className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                Krishnaramkumar. B
              </strong>
              , currently pursuing B.Com Computer Applications at P. S. R. Arts and Science College,
              Sivakasi.
            </p>
            <p>
              I have a foundation in accounting principles, journal entries, ledger posting, trial
              balance and financial statements.
            </p>
            <p>
              I completed a 15-day internship at a Trader Company, where I gained practical exposure
              to a professional work environment and assisted with basic office and computer-related
              activities.
            </p>
            <p>
              I believe in teamwork, communication, accuracy, responsibility and continuous
              learning.
            </p>
          </div>

          <div className="p-gutter-md rounded-md bg-light-accent-container dark:bg-dark-accent-container border border-light-accent/50 dark:border-dark-accent/50 flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="w-2 h-2 rounded-full bg-light-accent dark:bg-dark-accent"
                aria-hidden="true"
              />
              <span className="font-label text-label-sm uppercase text-light-on-accent-container dark:text-dark-on-accent-container">
                CURRENT FOCUS
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-accent-container dark:text-dark-on-accent-container">
              Seeking entry-level opportunities to apply my computer, business and communication
              skills while developing professional experience.
            </p>
          </div>
        </div>

        {/* Right Column: Three Pillar Cards */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md justify-between">
          {PILLARS.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change flex items-start gap-gutter-md"
            >
              <Icon
                className="w-5 h-5 text-light-accent dark:text-dark-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
