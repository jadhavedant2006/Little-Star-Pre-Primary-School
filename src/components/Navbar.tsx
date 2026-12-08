import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface NavbarProps {
  onOpenEnquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Preschool Admission', href: '#admission' },
  { label: 'Our Programs', href: '#programs' },
  { label: 'Contact Us', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['home', 'about', 'programs', 'admission', 'contact'];
      const scrollPos = window.scrollY + 140;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveHash(`#${id}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-2.5 sm:pt-3 transition-all duration-300">
      <div
        className={`max-w-[1240px] mx-auto rounded-[10px] border transition-all duration-300 ${
          scrolled
            ? 'bg-white border-slate-200/90 shadow-[0_10px_30px_rgba(41,62,143,0.12)]'
            : 'bg-white/95 backdrop-blur-md border-slate-200/75 shadow-[0_4px_18px_rgba(41,62,143,0.08)]'
        }`}
      >
        <div className="flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 py-2">
          {/* Zone 1: Brand Lockup (Logo + single-line wordmark) */}
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#293E8F] rounded-lg"
          >
            <img
              src={SCHOOL_INFO.logo}
              alt="Little Star Pre-Primary School Logo"
              referrerPolicy="no-referrer"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border border-slate-200 bg-white shrink-0"
            />
            <span className="font-bold text-[15px] sm:text-[17px] tracking-tight text-[#293E8F] whitespace-nowrap shrink-0">
              Little Star Pre-Primary
            </span>
          </a>

          {/* Zone 2: Strictly 5 Single-Line Navigation Links with EuroKids-style vertical dividers */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center">
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeHash === link.href;
              return (
                <div key={link.href} className="flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-4 w-[1px] bg-[#293E8F]/25 mx-1"
                    />
                  )}
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`relative px-3 py-2 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#293E8F] rounded ${
                      isActive
                        ? 'text-[#ED2A4F]'
                        : 'text-[#354C9E] hover:text-[#ED2A4F]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#ED2A4F]"
                      />
                    )}
                  </a>
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-[13px] font-bold bg-[#FCB921] text-[#181A20] hover:bg-[#ED2A4F] hover:text-white shadow-[0_6px_18px_rgba(252,185,33,0.3)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#293E8F]"
            >
              Enquire Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#293E8F] hover:bg-[#F7F9FF] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200/80 px-4 py-3 bg-white rounded-b-[10px]">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeHash === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`min-h-[44px] flex items-center px-3 rounded-lg text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F7F9FF] text-[#ED2A4F]'
                        : 'text-[#354C9E] hover:bg-[#F7F9FF] hover:text-[#ED2A4F]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                }}
                className="mt-2 min-h-[44px] w-full rounded-lg bg-[#FCB921] hover:bg-[#ED2A4F] text-[#181A20] hover:text-white font-bold text-[14px] transition-colors cursor-pointer"
              >
                Enquire Now
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
