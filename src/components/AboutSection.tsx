import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

export function AboutSection() {
  return (
    <section id="about" className="relative bg-[#F8F5EE] py-20 text-[#0B1120] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Reception & Interior Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden border border-[#0B1120]/10 bg-[#0B1120] shadow-[0_24px_60px_rgba(11,17,32,0.12)]">
              <LuxuryImage
                src={HOTEL_IMAGES.receptionLobby}
                alt="Hotel K Villa reception desk and welcoming interior lounge"
                title="Reception & Lounge"
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02] lg:h-full"
              />
            </div>
          </div>

          {/* Right: Editorial Introduction */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-[#8E6B2B]">
              About Hotel K Villa
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#0B1120] [text-wrap:balance]">
              An Intimate Sanctuary of Attentive Ahmedabad Hospitality
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#333B4D]">
              Situated at Ujala Circle within R.R. Estate in Sarkhej, Hotel K Villa offers a calm,
              well-maintained retreat tailored for travelers who value poise, cleanliness, and
              direct personal service.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#333B4D]">
              From our welcoming reception lounge to tranquil guest chambers, every stay is backed
              by attentive direct-desk assistance—connecting guests seamlessly to Sarkhej Roza, SG
              Highway, and Ahmedabad’s commercial corridors.
            </p>

            {/* Verified Property Summary Grid */}
            <div className="mt-9 grid grid-cols-1 gap-6 border-t border-[#0B1120]/15 pt-7 sm:grid-cols-2">
              <div>
                <span className="block text-xs font-semibold tracking-wide text-[#8E6B2B]">
                  Verified Location
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]">
                  Ujala Circle, Near Jaipur Golden Transport, R.R. Estate, Sarkhej, Ahmedabad
                  382210
                </p>
              </div>
              <div>
                <span className="block text-xs font-semibold tracking-wide text-[#8E6B2B]">
                  Direct Guest Desk
                </span>
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-[#0B1120] underline decoration-[#D4AF6A] underline-offset-4 hover:text-[#8E6B2B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8E6B2B]" />
                  <span>{HOTEL_INFO.phoneDisplay}</span>
                </a>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Google Rating: {HOTEL_INFO.ratingScore}/{HOTEL_INFO.ratingScale} ({HOTEL_INFO.reviewCount} Reviews)
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center bg-[#0B1120] px-6 py-3 text-sm font-semibold tracking-wide text-[#F5F1E8] transition-colors duration-200 hover:bg-[#192542] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1120] whitespace-nowrap shrink-0"
              >
                Send Stay Enquiry
              </a>
              <a
                href={HOTEL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0B1120] transition-colors hover:text-[#8E6B2B] whitespace-nowrap shrink-0"
              >
                <MapPin className="h-4 w-4 text-[#8E6B2B]" />
                <span>View on Google Maps</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
