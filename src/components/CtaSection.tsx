import { type FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ModalFrame } from './ModalFrame';
import { ScrollReveal } from './ScrollReveal';
import { StarfieldCanvas } from './StarfieldCanvas';

const STORAGE_KEY = 'cosmic_guardians_demo_email';

export function CtaSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!trimmed) {
      setError('Please enter an email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmittedEmail(trimmed);
    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage errors in private contexts
    }
    setEmail('');
  };

  const handleReset = () => {
    setSubmittedEmail(null);
    setError('');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative py-28 sm:py-32 lg:py-40 bg-[#050711] border-t border-[#F5F7FF]/10 overflow-hidden"
    >
      {/* Atmospheric Radial Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 60%, rgba(23, 107, 255, 0.16) 0%, rgba(116, 59, 255, 0.08) 45%, rgba(5, 7, 17, 0) 78%)',
        }}
      />
      <div className="absolute inset-0 opacity-65">
        <StarfieldCanvas density={48} />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 text-center">
        <ScrollReveal>
          <p className="font-accent text-sm font-semibold tracking-[0.26em] text-[#00D9FF] mb-4">
            COSMIC · The Cosmic Guardians
          </p>
          <h2
            id="cta-heading"
            className="font-display font-bold tracking-[0.04em] text-[#F5F7FF] leading-[1.1] mb-5"
            style={{ fontSize: 'clamp(2.1rem, 4.6vw, 3.85rem)' }}
          >
            The Stars Are Calling.
          </h2>
          <p className="font-body text-[16px] sm:text-[18px] leading-[1.7] text-[#C8D2E6] max-w-xl mx-auto mb-9">
            Your journey across the universe begins here.
          </p>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="group inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-sm bg-[#176BFF] hover:bg-[#2a78ff] text-[#F5F7FF] font-accent text-[15px] font-semibold tracking-[0.16em] transition-colors duration-200 cursor-pointer"
          >
            <span>Join the Journey</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </ScrollReveal>
      </div>

      {/* Journey Updates Interest Modal */}
      <ModalFrame
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Join the Journey"
        eyebrow="Future Announcements"
        maxWidthClass="max-w-lg"
      >
        {submittedEmail ? (
          <div className="space-y-5 py-2">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-[#00D9FF] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <p className="font-display text-base font-semibold text-[#F5F7FF]">
                  Interest Recorded Locally
                </p>
                <p className="font-body text-sm leading-[1.7] text-[#C8D2E6]">
                  Saved <span className="text-[#F5F7FF] font-medium">{submittedEmail}</span> in this
                  browser preview. No release dates, downloads, or mailing lists are active yet.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#F5F7FF]/10">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-sm border border-[#F5F7FF]/15 text-[#A7B1C5] hover:text-[#F5F7FF] font-accent text-sm tracking-[0.1em] transition-colors cursor-pointer"
              >
                Use Another Email
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-5 py-2 rounded-sm bg-[#176BFF] hover:bg-[#2a78ff] text-[#F5F7FF] font-accent text-sm font-semibold tracking-[0.1em] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <p className="font-body text-sm leading-[1.7] text-[#A7B1C5]">
              Follow the evolution of The Cosmic Guardians. This preview validates and stores your
              address only inside your local browser — no server transmission occurs.
            </p>

            <div>
              <label
                htmlFor="journey-email"
                className="block font-accent text-sm font-medium tracking-[0.12em] text-[#F5F7FF] mb-2"
              >
                Email Address
              </label>
              <input
                id="journey-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="name@example.com"
                autoComplete="email"
                className={`w-full min-h-[46px] px-4 rounded-sm bg-[#050711] border text-[#F5F7FF] placeholder:text-[#A7B1C5]/50 font-body text-sm transition-colors ${
                  error
                    ? 'border-red-400 focus:border-red-400'
                    : 'border-[#F5F7FF]/18 focus:border-[#00D9FF]'
                }`}
              />
              {error && (
                <p role="alert" className="mt-2 font-body text-xs text-red-300">
                  {error}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2.5 rounded-sm border border-[#F5F7FF]/15 text-[#A7B1C5] hover:text-[#F5F7FF] font-accent text-sm tracking-[0.1em] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-sm bg-[#176BFF] hover:bg-[#2a78ff] text-[#F5F7FF] font-accent text-sm font-semibold tracking-[0.12em] transition-colors cursor-pointer"
              >
                Save Interest
              </button>
            </div>
          </form>
        )}
      </ModalFrame>
    </section>
  );
}
