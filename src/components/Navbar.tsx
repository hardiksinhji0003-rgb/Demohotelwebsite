import { useEffect, useState } from 'react';
import { Menu, Phone, MessageCircle, X } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Accommodations', href: '#rooms' },
  { label: 'Services', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const MOBILE_ALL_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Hotel', href: '#about' },
  { label: 'Accommodations', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Guest Experience', href: '#experience' },
  { label: 'Photo Gallery', href: '#gallery' },
  { label: 'Nearby Places', href: '#attractions' },
  { label: 'Location', href: '#location' },
  { label: 'Contact Us', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'glass-navy border-b border-[#D4AF6A]/20 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#060913]/85 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-serif text-2xl font-semibold tracking-wider text-[#F5F1E8] transition-colors hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0"
          >
            HOTEL K VILLA
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-sm font-medium tracking-wide text-[#E5DFD3] transition-colors duration-200 hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#D4AF6A] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (Desktop) / Hamburger toggle (Mobile) */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              className="hidden items-center justify-center border border-[#D4AF6A]/70 bg-[#D4AF6A] px-5 py-2.5 text-sm font-semibold tracking-wide text-[#060913] transition-all duration-200 hover:bg-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C98F] md:inline-flex whitespace-nowrap shrink-0"
            >
              Enquire Now
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D4AF6A]/35 bg-[#0B1120]/80 text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#060913]/98 backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#D4AF6A]/20 px-6 py-4">
            <span className="font-serif text-xl font-semibold tracking-wider text-[#F5F1E8]">
              HOTEL K VILLA
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D4AF6A]/35 text-[#F5F1E8] hover:border-[#D4AF6A] hover:text-[#E6C98F]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile sections">
            <ul className="space-y-1">
              {MOBILE_ALL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center border-b border-white/5 py-2.5 font-serif text-2xl tracking-wide text-[#F5F1E8] transition-colors hover:text-[#D4AF6A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[#D4AF6A]/20 bg-[#0B1120] p-6 space-y-3">
            <a
              href={HOTEL_INFO.phoneHref}
              className="flex min-h-[46px] w-full items-center justify-center gap-2.5 bg-[#D4AF6A] px-5 py-3 text-sm font-semibold tracking-wide text-[#060913] transition-colors hover:bg-[#E6C98F]"
            >
              <Phone className="h-4 w-4" />
              <span>Call {HOTEL_INFO.phoneDisplay}</span>
            </a>
            <a
              href={HOTEL_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] w-full items-center justify-center gap-2.5 border border-[#D4AF6A]/50 px-5 py-3 text-sm font-medium tracking-wide text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
