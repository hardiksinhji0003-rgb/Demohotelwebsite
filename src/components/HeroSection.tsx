import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, MessageCircle, Phone, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';
import { AmbientParticles3D } from './AmbientParticles3D';
import { LuxuryImage } from './LuxuryImage';

export function HeroSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '8%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, prefersReducedMotion ? 1.06 : 1.14]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#060913] pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Reception Lobby Background Image */}
      <motion.div
        style={{ scale: bgScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-45 will-change-transform"
      >
        <LuxuryImage
          src={HOTEL_IMAGES.receptionLobby}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured Midnight Navy Contrast Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#060913]/94 via-[#060913]/75 to-[#060913]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#060913] via-transparent to-[#060913]/65"
      />

      {/* Realistic 3D Perspective Floating Gold Particles */}
      <AmbientParticles3D className="absolute inset-0 z-[2] h-full w-full" />

      {/* Main Editorial 2-Column Hero Layout */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Headline & Direct Enquiry Controls */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium tracking-wide text-[#E6C98F]"
            >
              <span>{t.hero.locationTag}</span>
              <span aria-hidden="true" className="text-[#D4AF6A]/60">
                ·
              </span>
              <span>{t.hero.roomsTag}</span>
              <span aria-hidden="true" className="text-[#D4AF6A]/60">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums text-[#F5F1E8]">
                <Star className="h-3.5 w-3.5 fill-[#D4AF6A] text-[#D4AF6A]" />
                <span>
                  {HOTEL_INFO.ratingScore}/{HOTEL_INFO.ratingScale} {t.hero.ratingSuffix} ({HOTEL_INFO.reviewCount})
                </span>
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[clamp(2.25rem,4.6vw,4.15rem)] font-semibold leading-[1.14] tracking-tight text-[#F5F1E8] [text-wrap:balance]"
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#D8D3C8] sm:text-lg"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Primary Contact & Enquiry Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#D4AF6A] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#060913] transition-all duration-200 hover:bg-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C98F] whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" />
                <span>
                  {t.hero.callCta} {HOTEL_INFO.phoneDisplay}
                </span>
              </a>

              <a
                href={HOTEL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-navy inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#D4AF6A]/60 px-6 py-3.5 text-sm font-medium tracking-wide text-[#F5F1E8] transition-all duration-200 hover:border-[#E6C98F] hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                <span>{t.hero.whatsappCta}</span>
              </a>

              <a
                href="#rooms"
                className="inline-flex min-h-[48px] items-center gap-2 px-2 py-3 text-sm font-medium tracking-wide text-[#E6C98F] transition-colors hover:text-[#F5F1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.exploreRooms}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-10 border-t border-white/10 pt-5 text-xs leading-relaxed tracking-wide text-[#B8C0D0]"
            >
              {t.hero.address}
            </motion.p>
          </div>

          {/* Right Column: Monumental Real Hotel Exterior Portrait Frame */}
          <motion.div
            style={{ y: frameY }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="animate-float-halo absolute -inset-3 border border-[#D4AF6A]/25"
              />
              <div className="animate-float-hero relative aspect-[3/4] w-full overflow-hidden border border-[#D4AF6A]/45 bg-[#0B1120] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
                <LuxuryImage
                  src={HOTEL_IMAGES.exterior}
                  alt="Hotel K. Villa building exterior in Sarkhej, Ahmedabad displaying AC Non AC Rooms and phone number 9558986122"
                  title="Hotel K. Villa Exterior"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060913]/85 via-[#060913]/30 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 text-xs text-[#E5DFD3]">
                  <span className="font-medium tracking-wide text-[#E6C98F]">
                    {t.hero.frameLocation}
                  </span>
                  <span className="tabular-nums text-[#F5F1E8]">
                    {HOTEL_INFO.phoneDisplay}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
