import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement | null>(null);

  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.rooms, href: '#rooms' },
    { label: t.nav.services, href: '#amenities' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const mobileAllLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.aboutHotel, href: '#about' },
    { label: t.nav.rooms, href: '#rooms' },
    { label: t.nav.amenities, href: '#amenities' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.nearby, href: '#attractions' },
    { label: t.nav.location, href: '#location' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const activeLanguage =
    SUPPORTED_LANGUAGES.find((item) => item.code === lang) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setLangMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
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
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-10">
          {/* Zone 1: Brand Logo & Single-line Wordmark */}
          <a
            href="#home"
            className="inline-flex min-w-0 items-center gap-2 font-serif text-[17px] font-semibold tracking-wide text-[#F5F1E8] transition-colors hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:gap-3 sm:text-2xl sm:tracking-wider whitespace-nowrap md:shrink-0"
          >
            <img
              src={HOTEL_IMAGES.logoThumb}
              alt="Hotel K Villa Logo"
              width={40}
              height={40}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-8 w-8 border border-[#D4AF6A]/60 object-cover object-center shrink-0 sm:h-10 sm:w-10"
            />
            <span className="truncate">HOTEL K VILLA</span>
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:gap-7 md:flex"
          >
            {navLinks.map((link) => (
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

          {/* Zone 3: Language Dropdown + Primary CTA / Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Accessible Language Selector Dropdown */}
            <div ref={langDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label={t.nav.languageLabel}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#D4AF6A]/40 bg-[#0B1120]/85 px-2.5 py-1.5 text-xs font-medium text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:min-h-[42px] sm:gap-2 sm:px-3 sm:py-2 whitespace-nowrap shrink-0"
              >
                <Globe className="h-3.5 w-3.5 text-[#D4AF6A] shrink-0" />
                <span lang={activeLanguage.code} className="hidden sm:inline">
                  {activeLanguage.nativeLabel}
                </span>
                <span lang={activeLanguage.code} className="sm:hidden">
                  {activeLanguage.shortLabel}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#D4AF6A] transition-transform duration-200 shrink-0 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langMenuOpen && (
                <ul
                  role="listbox"
                  aria-label={t.nav.languageLabel}
                  className="glass-navy absolute right-0 mt-2 w-44 border border-[#D4AF6A]/35 py-1 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                >
                  {SUPPORTED_LANGUAGES.map((option) => {
                    const isSelected = option.code === lang;
                    return (
                      <li key={option.code} role="presentation">
                        <button
                          type="button"
                          role="option"
                          lang={option.code}
                          aria-selected={isSelected}
                          onClick={() => {
                            setLang(option.code);
                            setLangMenuOpen(false);
                          }}
                          className={`flex min-h-[40px] w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors ${
                            isSelected
                              ? 'bg-[#D4AF6A]/18 font-semibold text-[#E6C98F]'
                              : 'text-[#E5DFD3] hover:bg-white/5 hover:text-[#F5F1E8]'
                          }`}
                        >
                          <span>{option.nativeLabel}</span>
                          {isSelected && <Check className="h-4 w-4 text-[#D4AF6A]" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <a
              href="#contact"
              className="hidden items-center justify-center border border-[#D4AF6A]/70 bg-[#D4AF6A] px-5 py-2.5 text-sm font-semibold tracking-wide text-[#060913] transition-all duration-200 hover:bg-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C98F] md:inline-flex whitespace-nowrap shrink-0"
            >
              {t.nav.enquireNow}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF6A]/35 bg-[#0B1120]/80 text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] md:hidden"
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
            <span className="inline-flex items-center gap-3 font-serif text-xl font-semibold tracking-wider text-[#F5F1E8]">
              <img
                src={HOTEL_IMAGES.logoThumb}
                alt="Hotel K Villa Logo"
                width={36}
                height={36}
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-9 w-9 border border-[#D4AF6A]/60 object-cover object-center shrink-0"
              />
              <span>HOTEL K VILLA</span>
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t.nav.closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D4AF6A]/35 text-[#F5F1E8] hover:border-[#D4AF6A] hover:text-[#E6C98F]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-5" aria-label="Mobile sections">
            <ul className="space-y-1">
              {mobileAllLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center border-b border-white/5 py-2.5 font-serif text-xl tracking-wide text-[#F5F1E8] transition-colors hover:text-[#D4AF6A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Language Switcher inside Mobile Drawer */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-medium text-[#D4AF6A]">{t.nav.languageLabel}</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {SUPPORTED_LANGUAGES.map((option) => {
                  const isSelected = option.code === lang;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      lang={option.code}
                      onClick={() => setLang(option.code)}
                      className={`min-h-[42px] border px-2 py-2 text-xs font-medium transition-colors ${
                        isSelected
                          ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#060913]'
                          : 'border-[#D4AF6A]/30 bg-[#0B1120] text-[#E5DFD3] hover:border-[#D4AF6A]'
                      }`}
                    >
                      {option.nativeLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="border-t border-[#D4AF6A]/20 bg-[#0B1120] p-6 space-y-3">
            <a
              href={HOTEL_INFO.phoneHref}
              className="flex min-h-[46px] w-full items-center justify-center gap-2.5 bg-[#D4AF6A] px-5 py-3 text-sm font-semibold tracking-wide text-[#060913] transition-colors hover:bg-[#E6C98F]"
            >
              <Phone className="h-4 w-4" />
              <span>
                {t.nav.callLabel} {HOTEL_INFO.phoneDisplay}
              </span>
            </a>
            <a
              href={HOTEL_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] w-full items-center justify-center gap-2.5 border border-[#D4AF6A]/50 px-5 py-3 text-sm font-medium tracking-wide text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
              <span>{t.nav.whatsappEnquiry}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
