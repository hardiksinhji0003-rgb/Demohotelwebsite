import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const footerLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.rooms, href: '#rooms' },
    { label: t.nav.services, href: '#amenities' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.nearby, href: '#attractions' },
    { label: t.nav.location, href: '#location' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="border-t border-[#D4AF6A]/20 bg-[#04060D] py-14 text-[#C9C3B8]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 font-serif text-2xl font-semibold tracking-wider text-[#F5F1E8] transition-colors hover:text-[#E6C98F]"
            >
              <img
                src={HOTEL_IMAGES.logoThumb}
                alt="Hotel K Villa Logo"
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-10 w-10 border border-[#D4AF6A]/60 object-cover object-center shrink-0"
              />
              <span>HOTEL K VILLA</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9CA6BA]">
              {t.location.address}
            </p>
            <p className="mt-3 text-xs text-[#D4AF6A]">
              {t.about.googleRatingLabel}: {HOTEL_INFO.ratingScore}/{HOTEL_INFO.ratingScale} ({HOTEL_INFO.reviewCount} {t.about.reviewsWord})
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#D4AF6A]">
              {t.footer.exploreHeading}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#E6C98F]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#D4AF6A]">
              {t.footer.directDeskHeading}
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={HOTEL_INFO.phoneHref}
                className="flex items-center gap-2 font-medium tabular-nums text-[#F5F1E8] transition-colors hover:text-[#E6C98F]"
              >
                <Phone className="h-4 w-4 text-[#D4AF6A]" />
                <span>{HOTEL_INFO.phoneDisplay}</span>
              </a>
              <a
                href={HOTEL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-[#E6C98F]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                <span>{t.footer.whatsappDesk}</span>
              </a>
              <a
                href={HOTEL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E6C98F]"
              >
                <span>{t.footer.directionsLink}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8D96AA] sm:flex-row sm:items-center">
          <p>
            © {year} {t.footer.copyrightSuffix}
          </p>
          <p>{t.footer.subLocation}</p>
        </div>
      </div>
    </footer>
  );
}
