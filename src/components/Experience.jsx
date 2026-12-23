import { CheckCircle2 } from 'lucide-react';

const RESPONSIBILITIES = [
  'Practical exposure to a professional work environment.',
  'Basic office and computer-related activities.',
  'Teamwork and communication.',
  'Time management.',
  'Accuracy and workplace responsibility.',
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-section-sm md:py-section-lg border-t border-light-outline dark:border-dark-outline reveal"
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent">
          03 / EXPERIENCE
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          Where I&apos;ve learned.
        </h2>
      </div>

      <div className="relative pl-gutter-lg md:pl-gutter-xl border-l border-light-outline dark:border-dark-outline ml-2">
        <span
          className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-light-surface dark:bg-dark-surface border-2 border-light-accent dark:border-dark-accent flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-light-accent dark:bg-dark-accent" />
        </span>

        <article className="p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-2.5 py-1 rounded-full bg-light-accent-container dark:bg-dark-accent-container text-light-on-accent-container dark:text-dark-on-accent-container font-label text-label-sm uppercase">
                Intern
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Trader Company
              </h3>
            </div>
            <span className="px-gutter-md py-1 rounded-full border border-light-outline dark:border-dark-outline font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              15-Day Internship
            </span>
          </div>

          <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {RESPONSIBILITIES.map((item) => (
              <li key={item} className="flex items-start gap-gutter-sm">
                <CheckCircle2
                  className="w-4 h-4 text-light-accent dark:text-dark-accent shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
