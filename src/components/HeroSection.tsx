import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, MessageCircle, Phone, Star } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';
import { AmbientParticles3D } from './AmbientParticles3D';
import { LuxuryImage } from './LuxuryImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.07]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#060913] pt-28 pb-16 sm:items-center sm:pt-32 sm:pb-24"
    >
      {/* Parallax Exterior Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <LuxuryImage
          src={HOTEL_IMAGES.heroExterior}
          alt="Hotel K Villa exterior illuminated at twilight in Sarkhej, Ahmedabad"
          title="Hotel K Villa"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured Contrast Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#060913]/95 via-[#060913]/75 to-[#060913]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#060913] via-transparent to-[#060913]/55"
      />

      {/* Realistic 3D Perspective Floating Gold Particles */}
      <AmbientParticles3D className="absolute inset-0 z-[2] h-full w-full" />

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          {/* Unboxed Metadata Bar (Zero-Pill Discipline) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium tracking-wide text-[#E6C98F]"
          >
            <span>Sarkhej, Ahmedabad</span>
            <span aria-hidden="true" className="text-[#D4AF6A]/60">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums text-[#F5F1E8]">
              <Star className="h-3.5 w-3.5 fill-[#D4AF6A] text-[#D4AF6A]" />
              <span>
                {HOTEL_INFO.ratingScore}/{HOTEL_INFO.ratingScale} Google Rating ({HOTEL_INFO.reviewCount} Reviews)
              </span>
            </span>
          </motion.div>

          {/* Balanced Display Headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.06] tracking-tight text-[#F5F1E8] [text-wrap:balance]"
          >
            Quiet Luxury &amp; Refined Hospitality in Sarkhej
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#D8D3C8] sm:text-lg"
          >
            Welcome to Hotel K Villa at Ujala Circle, R.R. Estate. An intimate, well-kept stay
            crafted for discerning business and leisure travelers seeking serene comfort and
            direct personal care in Ahmedabad.
          </motion.p>

          {/* Direct Action Controls */}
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
              <span>Call {HOTEL_INFO.phoneDisplay}</span>
            </a>

            <a
              href={HOTEL_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-navy inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#D4AF6A]/60 px-6 py-3.5 text-sm font-medium tracking-wide text-[#F5F1E8] transition-all duration-200 hover:border-[#E6C98F] hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
              <span>WhatsApp Enquiry</span>
            </a>

            <a
              href="#rooms"
              className="inline-flex min-h-[48px] items-center gap-2 px-3 py-3 text-sm font-medium tracking-wide text-[#E6C98F] transition-colors hover:text-[#F5F1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0"
            >
              <span>Explore Accommodations</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Subtle Address Line */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 border-t border-white/10 pt-5 text-xs leading-relaxed tracking-wide text-[#B8C0D0]"
          >
            {HOTEL_INFO.address}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
