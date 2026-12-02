import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Accommodations', href: '#rooms' },
  { label: 'Services', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Nearby', href: '#attractions' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D4AF6A]/20 bg-[#04060D] py-14 text-[#C9C3B8]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-2xl font-semibold tracking-wider text-[#F5F1E8]"
            >
              HOTEL K VILLA
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9CA6BA]">
              {HOTEL_INFO.address}
            </p>
            <p className="mt-3 text-xs text-[#D4AF6A]">
              Google Rating: {HOTEL_INFO.ratingScore}/{HOTEL_INFO.ratingScale} ({HOTEL_INFO.reviewCount} Reviews)
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#D4AF6A]">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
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
              Direct Desk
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
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={HOTEL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E6C98F]"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8D96AA] sm:flex-row sm:items-center">
          <p>© {year} Hotel K Villa, Sarkhej, Ahmedabad. All rights reserved.</p>
          <p>Ujala Circle · R.R. Estate · Gujarat 382210</p>
        </div>
      </div>
    </footer>
  );
}
