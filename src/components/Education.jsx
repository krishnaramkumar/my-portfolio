import { BookOpen, BadgeCheck } from 'lucide-react';

const EDUCATION_LIST = [
  {
    kicker: 'EDUCATION 01',
    degree: 'B.Com Computer Applications',
    institution: 'P. S. R. Arts and Science College, Sivakasi',
    year: '2027',
    current: true,
  },
  {
    kicker: 'EDUCATION 02',
    degree: 'Higher Secondary (Class XII)',
    institution: 'Higher Secondary Education',
    year: '2024',
    current: false,
  },
  {
    kicker: 'EDUCATION 03',
    degree: 'SSLC (Class X)',
    institution: 'Secondary School Leaving Certificate',
    year: '2022',
    current: false,
  },
];

const ACCOUNTING_TOPICS = [
  'Journal Entries',
  'Ledger Posting',
  'Trial Balance',
  'Trading Account',
  'Profit & Loss Account',
  'Balance Sheet',
];

const PERSONAL_INFO = [
  { label: 'Name', value: 'Krishnaramkumar. B' },
  { label: 'Location', value: 'Sivakasi, Tamil Nadu, India' },
  { label: 'Nationality', value: 'Indian' },
  { label: 'Languages', value: 'Tamil and English' },
  { label: 'Professional Status', value: 'Open to Opportunities', accent: true },
  { label: 'Education', value: 'B.Com Computer Applications' },
  { label: 'Graduation', value: '2027', tabular: true },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-section-sm md:py-section-lg border-t border-light-outline dark:border-dark-outline reveal"
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent">
          05 / EDUCATION
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          Education &amp; learning.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Academic Timeline */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          {EDUCATION_LIST.map((item) => (
            <article
              key={item.kicker}
              className="p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span
                  className={`font-label text-label-sm uppercase ${
                    item.current
                      ? 'text-light-accent dark:text-dark-accent'
                      : 'text-light-muted dark:text-dark-muted'
                  }`}
                >
                  {item.kicker}
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {item.degree}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.institution}
                </p>
              </div>
              <span
                className={`self-start sm:self-center px-gutter-md py-1 rounded-full font-label text-label-md tabular-nums shrink-0 ${
                  item.current
                    ? 'bg-light-accent-container dark:bg-dark-accent-container text-light-on-accent-container dark:text-dark-on-accent-container'
                    : 'border border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {item.year}
              </span>
            </article>
          ))}
        </div>

        {/* Right: Accounting Fundamentals + Personal Information */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <article className="p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                ACCOUNTING FUNDAMENTALS
              </h3>
              <BookOpen
                className="w-5 h-5 text-light-accent dark:text-dark-accent"
                aria-hidden="true"
              />
            </div>
            <div className="grid grid-cols-2 gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {ACCOUNTING_TOPICS.map((topic) => (
                <span key={topic} className="flex items-center gap-gutter-xs">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-light-accent dark:bg-dark-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </span>
              ))}
            </div>
          </article>

          <article className="p-gutter-lg rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                PERSONAL INFORMATION
              </h3>
              <BadgeCheck
                className="w-5 h-5 text-light-accent dark:text-dark-accent"
                aria-hidden="true"
              />
            </div>
            <dl className="grid grid-cols-1 gap-gutter-sm font-body text-body-sm">
              {PERSONAL_INFO.map((row) => (
                <div key={row.label} className="flex justify-between gap-gutter-md">
                  <dt className="text-light-muted dark:text-dark-muted">{row.label}</dt>
                  <dd
                    className={`font-medium text-right ${
                      row.accent
                        ? 'text-light-accent dark:text-dark-accent'
                        : 'text-light-on-surface dark:text-dark-on-surface'
                    } ${row.tabular ? 'tabular-nums' : ''}`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
