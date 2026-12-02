import { ArrowUpRight, MessageCircle, Phone, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

export function GuestExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section-optimize relative bg-[#0B1120] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Atmospheric Guest Experience & Verified Rating */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
              {t.experience.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.95rem)] font-semibold leading-[1.18] text-[#F5F1E8] [text-wrap:balance]">
              {t.experience.headline}
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#C9C3B8]">
              {t.experience.body}
            </p>

            {/* Verified Google Rating Metric Block */}
            <div className="mt-9 border border-[#D4AF6A]/25 bg-[#060913] p-7 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#D4AF6A]">
                    {t.experience.ratingHeading}
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-serif text-5xl font-semibold tabular-nums text-[#F5F1E8]">
                      {HOTEL_INFO.ratingScore}
                    </span>
                    <span className="text-lg tabular-nums text-[#B8C0D0]">
                      / {HOTEL_INFO.ratingScale}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-5 w-5 fill-[#D4AF6A] text-[#D4AF6A]"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-4 border-t border-white/10 pt-4 text-sm text-[#C9C3B8]">
                {t.experience.basedOnPrefix}{' '}
                <span className="font-semibold tabular-nums text-[#F5F1E8]">
                  {HOTEL_INFO.reviewCount}
                </span>{' '}
                {t.experience.basedOnSuffix}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={HOTEL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#E6C98F] underline decoration-[#D4AF6A]/60 underline-offset-4 transition-colors hover:text-[#F5F1E8]"
                >
                  <span>{t.experience.viewReviewsLink}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#060913] transition-colors hover:bg-[#E6C98F] whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" />
                <span>{t.experience.speakDeskBtn}</span>
              </a>
              <a
                href={HOTEL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#D4AF6A]/50 px-6 py-3 text-sm font-medium text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                <span>{t.experience.messageWhatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* Right: Interior Mirror & Room Photography */}
          <div className="lg:col-span-6">
            <div className="animate-float-experience relative h-full min-h-[340px] overflow-hidden border border-[#D4AF6A]/20 bg-[#060913]">
              <LuxuryImage
                src={HOTEL_IMAGES.roomEmeraldMirror}
                alt="Hotel K Villa interior room reflection showing wall-mounted television, mirror, and fresh white bedding"
                title="Guest Room Interior"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
