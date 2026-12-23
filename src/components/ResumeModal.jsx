import { X } from 'lucide-react';

export default function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl bg-light-surface dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-gutter-sm">
          <div>
            <span className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent">
              RESUME SUMMARY
            </span>
            <h3
              id="resume-modal-title"
              className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
            >
              KRISHNARAMKUMAR. B
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume summary"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-accent dark:hover:border-dark-accent transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <p>
            <strong className="text-light-on-surface dark:text-dark-on-surface">Education:</strong>{' '}
            B.Com Computer Applications at P. S. R. Arts and Science College, Sivakasi (2027).
            Higher Secondary — 2024. SSLC — 2022.
          </p>
          <p>
            <strong className="text-light-on-surface dark:text-dark-on-surface">Internship:</strong>{' '}
            15-Day Internship at Trader Company — practical exposure to office operations,
            computer-related activities, teamwork, time management, accuracy, and workplace
            responsibility.
          </p>
          <p>
            <strong className="text-light-on-surface dark:text-dark-on-surface">
              Core Competencies:
            </strong>{' '}
            MS Word, MS Excel, MS Office, Data Entry, Documentation, Basic Computer Applications,
            Journal Entries, Ledger Posting, Trial Balance, Financial Statements, Communication,
            and Time Management.
          </p>
          <p>
            <strong className="text-light-on-surface dark:text-dark-on-surface">
              Languages &amp; Location:
            </strong>{' '}
            Tamil &amp; English • Sivakasi, Tamil Nadu, India.
          </p>
        </div>

        <div className="pt-gutter-sm border-t border-light-outline dark:border-dark-outline flex justify-end gap-gutter-sm">
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center justify-center px-gutter-md py-2 rounded bg-light-accent dark:bg-dark-accent text-light-on-accent dark:text-dark-on-accent hover:bg-accent-hover font-body text-label-lg transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}
