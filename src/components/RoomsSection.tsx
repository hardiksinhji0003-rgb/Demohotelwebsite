import { MessageCircle, Phone } from 'lucide-react';
import { HOTEL_INFO, ROOM_SHOWCASES } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

interface RoomsSectionProps {
  onEnquireRoom: (roomTitle: string) => void;
}

export function RoomsSection({ onEnquireRoom }: RoomsSectionProps) {
  return (
    <section id="rooms" className="relative bg-[#0B1120] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D4AF6A]/20 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
              Rooms &amp; Accommodation
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#F5F1E8] [text-wrap:balance]">
              Restful Chambers Designed for Calm &amp; Privacy
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8C0D0]">
            Room configurations, seasonal tariffs, and current availability are confirmed directly
            by our front desk to ensure accurate accommodation matching for your stay.
          </p>
        </div>

        {/* Room Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {ROOM_SHOWCASES.map((room) => (
            <article
              key={room.id}
              className="group flex flex-col overflow-hidden border border-[#D4AF6A]/20 bg-[#060913] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111A2E]">
                <LuxuryImage
                  src={room.image}
                  alt={room.imageAlt}
                  title={room.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060913]/85 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#D4AF6A]">
                    {room.label}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold tracking-wide text-[#F5F1E8] sm:text-3xl">
                    {room.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#C9C3B8] sm:text-base">
                    {room.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#D8D3C8]">
                    {room.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4AF6A]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onEnquireRoom(room.title)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-[#D4AF6A] px-5 py-3 text-sm font-semibold tracking-wide text-[#060913] transition-colors duration-200 hover:bg-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C98F] whitespace-nowrap shrink-0 sm:flex-initial"
                  >
                    Enquire Availability
                  </button>

                  <a
                    href={`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Hotel K Villa, I would like to enquire about availability and tariff for ${room.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#D4AF6A]/45 px-5 py-3 text-sm font-medium tracking-wide text-[#F5F1E8] transition-colors duration-200 hover:border-[#D4AF6A] hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#D4AF6A]" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={HOTEL_INFO.phoneHref}
                    aria-label={`Call front desk about ${room.title}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/15 px-4 py-3 text-xs font-medium text-[#C9C3B8] transition-colors hover:border-[#D4AF6A]/50 hover:text-[#F5F1E8] whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF6A]" />
                    <span>Call Desk</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
