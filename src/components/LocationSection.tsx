import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, Navigation } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTEL_INFO } from '../data/hotelData';

export function LocationSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL_INFO.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="location" className="section-optimize relative bg-[#0B1120] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left: Address & Directions Panel */}
          <div className="flex flex-col justify-between border border-[#D4AF6A]/20 bg-[#060913] p-8 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
                {t.location.kicker}
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.18] text-[#F5F1E8] [text-wrap:balance]">
                {t.location.headline}
              </h2>

              <div className="mt-8 space-y-6 border-t border-white/10 pt-7">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#D4AF6A]">
                    {t.location.addressLabel}
                  </span>
                  <div className="mt-2 flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                    <address className="text-sm not-italic leading-relaxed text-[#E5DFD3] sm:text-base">
                      {t.location.address}
                    </address>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#D4AF6A]">
                    {t.location.landmarkLabel}
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B8C0D0]">
                    {t.location.landmarkText}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={HOTEL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2.5 bg-[#D4AF6A] px-5 py-3 text-sm font-semibold text-[#060913] transition-colors hover:bg-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C98F] whitespace-nowrap shrink-0"
              >
                <Navigation className="h-4 w-4" />
                <span>{t.location.getDirections}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#D4AF6A]/45 px-5 py-3 text-sm font-medium text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#D4AF6A]" />
                    <span>{t.location.copiedAddress}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#D4AF6A]" />
                    <span>{t.location.copyAddress}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Interactive Google Maps Embed */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] overflow-hidden border border-[#D4AF6A]/25 bg-[#060913]">
              <iframe
                title="Hotel K Villa Sarkhej Ahmedabad Google Map"
                src={HOTEL_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0 lg:min-h-[460px]"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
