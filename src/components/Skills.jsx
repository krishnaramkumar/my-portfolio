import { useState } from 'react';
import { Monitor, Calculator, Handshake } from 'lucide-react';

const SKILL_TAGS = [
  { label: 'MS Word', cat: 'office' },
  { label: 'MS Excel', cat: 'office' },
  { label: 'MS Office', cat: 'office' },
  { label: 'Data Entry', cat: 'office' },
  { label: 'Documentation', cat: 'office' },
  { label: 'Basic Computer Applications', cat: 'office' },
  { label: 'Accounting Fundamentals', cat: 'accounting' },
  { label: 'Basic Problem Solving', cat: 'professional' },
  { label: 'Communication', cat: 'professional' },
  { label: 'Teamwork', cat: 'professional' },
  { label: 'Quick Learning', cat: 'professional' },
  { label: 'Time Management', cat: 'professional' },
  { label: 'Adaptability', cat: 'professional' },
  { label: 'Positive Attitude', cat: 'professional' },
];

const SKILL_CARDS = [
  {
    id: 'office',
    title: 'OFFICE & PRODUCTIVITY',
    Icon: Monitor,
    items: ['Microsoft Word', 'Microsoft Excel', 'Microsoft Office', 'Computer Applications'],
  },
  {
    id: 'accounting',
    title: 'BUSINESS & ACCOUNTING',
    Icon: Calculator,
    items: [
      'Journal Entries',
      'Ledger Posting',
      'Trial Balance',
      'Financial Statements',
      'Trading Account',
      'Profit & Loss Account',
      'Balance Sheet',
    ],
  },
  {
    id: 'professional',
    title: 'PROFESSIONAL SKILLS',
    Icon: Handshake,
    items: [
      'Communication',
      'Teamwork',
      'Quick Learning',
      'Time Management',
      'Basic Problem Solving',
      'Adaptability',
    ],
  },
];

export default function Skills() {
  const [activeTag, setActiveTag] = useState(null);

  const handleTagClick = (tag) => {
    setActiveTag((prev) => (prev?.label === tag.label ? null : tag));
  };

  return (
    <section
      id="skills"
      className="py-section-sm md:py-section-lg border-t border-light-outline dark:border-dark-outline reveal"
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent">
          02 / EXPERTISE
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          Tools &amp; capabilities.
        </h2>
      </div>

      {/* Interactive Skill Tag Cloud */}
      <div
        className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl"
        role="group"
        aria-label="Interactive Skill Tag Cloud"
      >
        {SKILL_TAGS.map((tag) => {
          const isSelected = activeTag?.label === tag.label;
          return (
            <button
              key={tag.label}
              type="button"
              onClick={() => handleTagClick(tag)}
              aria-pressed={isSelected}
              className={`px-gutter-md py-gutter-sm rounded-full bg-light-surface-container dark:bg-dark-surface-container border font-body text-label-md transition-colors duration-state-change ${
                isSelected
                  ? 'border-light-accent dark:border-dark-accent text-light-accent dark:text-dark-accent'
                  : 'border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-accent dark:hover:border-dark-accent hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              {tag.label}
            </button>
          );
        })}
      </div>

      {/* Three Columns of Skill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {SKILL_CARDS.map(({ id, title, Icon, items }) => {
          const isHighlighted = activeTag?.cat === id;
          return (
            <article
              key={id}
              className={`h-full p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border transition-colors duration-state-change flex flex-col gap-gutter-md ${
                isHighlighted
                  ? 'border-light-accent dark:border-dark-accent'
                  : 'border-light-outline dark:border-dark-outline'
              }`}
            >
              <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-gutter-sm">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {title}
                </h3>
                <Icon
                  className="w-5 h-5 text-light-accent dark:text-dark-accent"
                  aria-hidden="true"
                />
              </div>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-gutter-sm">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-light-accent dark:bg-dark-accent shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
