import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/cosmicData';
import { CosmicLogo } from './CosmicLogo';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#050711]/92 backdrop-blur-md border-b border-[#F5F7FF]/10'
            : 'bg-gradient-to-b from-[#050711]/80 via-[#050711]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 h-16 lg:h-[74px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            aria-label="COSMIC — Return to top"
            className="whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
          >
            <CosmicLogo compact />
          </a>

          {/* Zone 2: Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 font-accent text-[15px] font-medium tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-[#F5F7FF]' : 'text-[#A7B1C5] hover:text-[#F5F7FF]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#00D9FF] origin-left transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#universe"
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-[#176BFF] hover:bg-[#2a78ff] text-[#F5F7FF] font-accent text-[14px] font-semibold tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-200"
            >
              Explore the Game
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#F5F7FF]/15 text-[#F5F7FF] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-16 bottom-0 z-30 lg:hidden bg-[#050711]/98 backdrop-blur-lg transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="h-full flex flex-col justify-between px-6 py-8 overflow-y-auto"
        >
          <div className="flex flex-col border-t border-[#F5F7FF]/10">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  tabIndex={mobileOpen ? 0 : -1}
                  className={`flex items-center justify-between min-h-[54px] border-b border-[#F5F7FF]/10 font-display text-base tracking-[0.12em] transition-colors ${
                    isActive ? 'text-[#00D9FF]' : 'text-[#F5F7FF] hover:text-[#00D9FF]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-xs font-accent text-[#A7B1C5]">
                    {isActive ? 'Active' : ''}
                  </span>
                </a>
              );
            })}
          </div>

          <div className="pt-8">
            <a
              href="#universe"
              onClick={handleLinkClick}
              tabIndex={mobileOpen ? 0 : -1}
              className="w-full min-h-[48px] inline-flex items-center justify-center rounded-sm bg-[#176BFF] hover:bg-[#2a78ff] text-[#F5F7FF] font-accent text-base font-semibold tracking-[0.14em] transition-colors"
            >
              Explore the Game
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
