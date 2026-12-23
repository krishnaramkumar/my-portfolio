import { useState } from 'react';
import { Phone, Mail, MapPin, Briefcase, Code2, ArrowUpRight } from 'lucide-react';

const WHATSAPP_NUMBER = '918778282738';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (feedback.text) {
      setFeedback({ type: '', text: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setFeedback({
        type: 'error',
        text: 'Please fill in all required fields before submitting.',
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    const formatted = [
      'Hello Krishnaramkumar,',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      `Message: ${message}`,
    ].join('\n');

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatted)}`;

    setFeedback({
      type: 'success',
      text: 'Opening WhatsApp with your prepared message...',
    });

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="py-section-sm md:py-section-lg border-t border-light-outline dark:border-dark-outline reveal"
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent">
          06 / CONTACT
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          Let&apos;s connect.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* LEFT: Contact Form */}
        <div className="lg:col-span-7 p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline">
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Full Name <span className="text-light-accent dark:text-dark-accent">*</span>
                </span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-gutter-md py-2.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted dark:placeholder:text-dark-muted focus:outline-none focus:border-light-accent dark:focus:border-dark-accent focus:ring-1 focus:ring-light-accent dark:focus:ring-dark-accent transition-colors duration-state-change"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Email Address <span className="text-light-accent dark:text-dark-accent">*</span>
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full px-gutter-md py-2.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted dark:placeholder:text-dark-muted focus:outline-none focus:border-light-accent dark:focus:border-dark-accent focus:ring-1 focus:ring-light-accent dark:focus:ring-dark-accent transition-colors duration-state-change"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Subject <span className="text-light-accent dark:text-dark-accent">*</span>
              </span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Internship / Entry-Level Opportunity"
                className="w-full px-gutter-md py-2.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted dark:placeholder:text-dark-muted focus:outline-none focus:border-light-accent dark:focus:border-dark-accent focus:ring-1 focus:ring-light-accent dark:focus:ring-dark-accent transition-colors duration-state-change"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Message <span className="text-light-accent dark:text-dark-accent">*</span>
              </span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-gutter-md py-2.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted dark:placeholder:text-dark-muted focus:outline-none focus:border-light-accent dark:focus:border-dark-accent focus:ring-1 focus:ring-light-accent dark:focus:ring-dark-accent transition-colors duration-state-change"
              />
            </label>

            {feedback.text && (
              <p
                role="status"
                className={`font-body text-body-sm ${
                  feedback.type === 'error'
                    ? 'text-light-on-surface dark:text-dark-on-surface font-medium'
                    : 'text-light-accent dark:text-dark-accent'
                }`}
              >
                {feedback.text}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-3 rounded bg-light-accent dark:bg-dark-accent text-light-on-accent dark:text-dark-on-accent hover:bg-accent-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent"
            >
              <span className="font-body text-label-md uppercase">
                SUBMIT &amp; REDIRECT TO WHATSAPP
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <p className="font-body text-body-sm text-light-muted dark:text-dark-muted text-center">
              Your message will be prepared in WhatsApp for you to review and send.
            </p>
          </form>
        </div>

        {/* RIGHT: Direct Contact Details */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change flex items-center gap-gutter-md"
          >
            <Phone className="w-5 h-5 text-light-accent dark:text-dark-accent shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-label text-label-sm uppercase text-light-muted dark:text-dark-muted">
                PHONE / WHATSAPP
              </span>
              <span className="font-body text-body-md font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums">
                +91 87782 82738
              </span>
            </div>
          </a>

          <a
            href="mailto:riodark420@gmail.com"
            className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-light-accent dark:hover:border-dark-accent transition-colors duration-state-change flex items-center gap-gutter-md"
          >
            <Mail className="w-5 h-5 text-light-accent dark:text-dark-accent shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-label text-label-sm uppercase text-light-muted dark:text-dark-muted">
                EMAIL
              </span>
              <span className="font-body text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                riodark420@gmail.com
              </span>
            </div>
          </a>

          <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline flex items-center gap-gutter-md">
            <MapPin className="w-5 h-5 text-light-accent dark:text-dark-accent shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-label text-label-sm uppercase text-light-muted dark:text-dark-muted">
                LOCATION
              </span>
              <span className="font-body text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                Sivakasi, Tamil Nadu, India
              </span>
            </div>
          </div>

          <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline flex items-center gap-gutter-md">
            <Briefcase className="w-5 h-5 text-light-accent dark:text-dark-accent shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-label text-label-sm uppercase text-light-muted dark:text-dark-muted">
                LINKEDIN
              </span>
              <span className="font-body text-body-md text-light-muted dark:text-dark-muted">
                Add profile URL placeholder
              </span>
            </div>
          </div>

          <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline flex items-center gap-gutter-md">
            <Code2 className="w-5 h-5 text-light-accent dark:text-dark-accent shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-label text-label-sm uppercase text-light-muted dark:text-dark-muted">
                GITHUB
              </span>
              <span className="font-body text-body-md text-light-muted dark:text-dark-muted">
                Add profile URL placeholder
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
