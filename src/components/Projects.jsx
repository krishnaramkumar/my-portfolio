import { useState } from 'react';
import { RefreshCw, ExternalLink, Github } from 'lucide-react';

const PROJECTS = [
  {
    number: 'PROJECT 01',
    badge: 'Academic Showcase',
    title: 'Business Analytics Dashboard',
    description:
      'A business analytics dashboard showcasing key performance indicators, business metrics, data visualisation and actionable insights.',
    details:
      'Focuses on structuring raw commercial datasets into executive KPI summaries, pivot tables, and visual trend charts for decision support.',
    tags: ['Excel', 'Data Analysis', 'Charts'],
    demoUrl: '',
    githubUrl: '',
  },
  {
    number: 'PROJECT 02',
    badge: 'Academic Showcase',
    title: 'AI-Powered Customer Service Analysis',
    description:
      'An academic project exploring customer service queries, response performance and customer satisfaction using sample business data.',
    details:
      'Examines ticket resolution times, recurring query categories, and satisfaction patterns using Pandas data frames and visual reporting.',
    tags: ['Python', 'Pandas', 'Data Visualisation'],
    demoUrl: '',
    githubUrl: '',
  },
  {
    number: 'PROJECT 03',
    badge: 'Academic Showcase',
    title: 'E-commerce GA4 Migration & Enhanced Conversion Tracking',
    description:
      'An academic case study exploring Google Analytics 4 migration, e-commerce event tracking, conversion measurement and reporting.',
    details:
      'Maps checkout funnel events, tag triggers, and conversion attribution schemas to document clean e-commerce measurement workflows.',
    tags: ['GA4', 'Google Tag Manager', 'Analytics'],
    demoUrl: '',
    githubUrl: '',
  },
  {
    number: 'PROJECT 04',
    badge: 'Academic Showcase',
    title: 'Office Productivity & Documentation',
    description:
      'A practical showcase of spreadsheet management, office documentation and organised data-entry workflows.',
    details:
      'Demonstrates structured business letters, formatted reports, Excel ledger sheets, and accurate data-entry templates for daily operations.',
    tags: ['MS Excel', 'MS Word', 'Documentation'],
    demoUrl: '',
    githubUrl: '',
  },
];

function ProjectCard({ project }) {
  const [flipped, setFlipped] = useState(false);

  const handleToggle = () => setFlipped((prev) => !prev);
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <div
      className={`flip-card flip-perspective cursor-pointer ${flipped ? 'is-flipped' : ''}`}
      tabIndex={0}
      role="button"
      aria-label={`Flip ${project.title} project card`}
      aria-pressed={flipped}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
    >
      <div className="flip-inner">
        {/* Front Face */}
        <article className="flip-face absolute inset-0 p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-display text-title-md text-light-accent dark:text-dark-accent tabular-nums">
                {project.number}
              </span>
              <span className="px-2.5 py-0.5 rounded-full border border-light-outline dark:border-dark-outline font-label text-label-md text-light-muted dark:text-dark-muted">
                {project.badge}
              </span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {project.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap gap-gutter-xs">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline dark:border-dark-outline font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="pt-gutter-sm border-t border-light-outline dark:border-dark-outline flex items-center justify-between font-label text-label-md text-light-accent dark:text-dark-accent">
              <span>Click card to inspect</span>
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
        </article>

        {/* Back Face */}
        <article className="flip-face flip-back absolute inset-0 p-gutter-lg rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-accent dark:border-dark-accent flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent">
                {project.number} DETAILS
              </span>
              <span className="font-label text-label-md text-light-muted dark:text-dark-muted">
                Showcase Entry
              </span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {project.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.details}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline dark:border-dark-outline">
            <div className="flex items-center gap-gutter-md">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-light-accent dark:text-dark-accent hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-label text-label-md text-light-muted dark:text-dark-muted">
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  Demo URL (Placeholder)
                </span>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-accent dark:hover:text-dark-accent"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  GitHub
                </a>
              )}
            </div>

            <span className="font-label text-label-md text-light-accent dark:text-dark-accent">
              Flip back ↺
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-section-sm md:py-section-lg border-t border-light-outline dark:border-dark-outline reveal"
    >
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent">
            04 / PROJECTS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Selected work.
          </h2>
        </div>
        <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
          Academic &amp; practical showcase entries — click any card to flip for details.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}
