import { useState } from 'react';
import { LEGAL_DOCUMENTS, NAV_LINKS } from '../data/cosmicData';
import { CosmicLogo } from './CosmicLogo';
import { ModalFrame } from './ModalFrame';

type LegalKey = keyof typeof LEGAL_DOCUMENTS;

export function Footer() {
  const [openLegal, setOpenLegal] = useState<LegalKey | null>(null);
  const currentDoc = openLegal ? LEGAL_DOCUMENTS[openLegal] : null;

  return (
    <footer className="bg-[#050711] border-t border-[#F5F7FF]/10">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 pb-12 border-b border-[#F5F7FF]/8">
          <div className="space-y-3">
            <a href="#home" aria-label="COSMIC — Back to top" className="inline-block">
              <CosmicLogo />
            </a>
            <p className="font-accent text-sm tracking-[0.16em] text-[#A7B1C5]">
              The Cosmic Guardians
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-accent text-[14px] font-medium tracking-[0.12em] text-[#A7B1C5] hover:text-[#F5F7FF] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A7B1C5]">
          <p className="font-body">© 2026 COSMIC. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setOpenLegal('privacy')}
              className="font-body hover:text-[#F5F7FF] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setOpenLegal('terms')}
              className="font-body hover:text-[#F5F7FF] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      <ModalFrame
        open={Boolean(currentDoc)}
        onClose={() => setOpenLegal(null)}
        title={currentDoc?.title ?? ''}
        eyebrow={currentDoc?.updated}
        maxWidthClass="max-w-2xl"
      >
        {currentDoc && (
          <div className="space-y-4">
            {currentDoc.paragraphs.map((paragraph, index) => (
              <p key={index} className="font-body text-sm sm:text-[15px] leading-[1.75] text-[#C8D2E6]">
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </ModalFrame>
    </footer>
  );
}
