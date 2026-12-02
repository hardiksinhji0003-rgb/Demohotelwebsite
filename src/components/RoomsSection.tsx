import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTEL_INFO, ROOM_SHOWCASES } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

interface RoomsSectionProps {
  onEnquireRoom: (roomTitle: string) => void;
}

export function RoomsSection({ onEnquireRoom }: RoomsSectionProps) {
  const { t } = useLanguage();
  const [activeAngles, setActiveAngles] = useState<Record<string, number>>({});

  return (
    <section id="rooms" className="section-optimize relative bg-[#0B1120] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D4AF6A]/20 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
              {t.rooms.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.95rem)] font-semibold leading-[1.18] text-[#F5F1E8] [text-wrap:balance]">
              {t.rooms.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8C0D0]">
            {t.rooms.subtitle}
          </p>
        </div>

        {/* 3-Column Authentic Room Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {ROOM_SHOWCASES.map((room, cardIdx) => {
            const roomCopy = t.rooms.cards[cardIdx] || t.rooms.cards[0];
            const activeIdx = activeAngles[room.id] ?? 0;
            const currentAngle = room.angles[activeIdx] || room.angles[0];

            return (
              <article
                key={room.id}
                className="group flex flex-col overflow-hidden border border-[#D4AF6A]/20 bg-[#060913] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111A2E]">
                  <LuxuryImage
                    src={currentAngle.src}
                    alt={currentAngle.alt}
                    title={roomCopy.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060913]/90 to-transparent"
                  />
                </div>

                {/* Angle Switcher Strip */}
                <div
                  role="tablist"
                  aria-label={roomCopy.title}
                  className="grid grid-cols-3 border-b border-[#D4AF6A]/15 bg-[#090E1B]"
                >
                  {room.angles.map((angle, idx) => {
                    const isSelected = idx === activeIdx;
                    const angleText = roomCopy.angleLabels[idx] || angle.label;
                    return (
                      <button
                        key={angle.src}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() =>
                          setActiveAngles((prev) => ({ ...prev, [room.id]: idx }))
                        }
                        className={`min-h-[40px] px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap truncate ${
                          isSelected
                            ? 'bg-[#D4AF6A]/15 text-[#E6C98F] border-b-2 border-[#D4AF6A]'
                            : 'text-[#9CA6BA] hover:text-[#F5F1E8]'
                        }`}
                      >
                        {angleText}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#D4AF6A]">
                      {roomCopy.label}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold tracking-wide text-[#F5F1E8]">
                      {roomCopy.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#C9C3B8]">
                      {roomCopy.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs sm:text-sm text-[#D8D3C8]">
                      {roomCopy.highlights.map((item) => (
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

                  <div className="mt-7 flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onEnquireRoom(roomCopy.title)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-[#D4AF6A] px-4 py-2.5 text-sm font-semibold tracking-wide text-[#060913] transition-colors duration-200 hover:bg-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C98F] whitespace-nowrap shrink-0"
                    >
                      {t.rooms.enquireBtn}
                    </button>

                    <a
                      href={`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Hotel K Villa, I would like to enquire about availability and tariff for ${room.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.rooms.whatsappBtn} - ${roomCopy.title}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#D4AF6A]/45 px-4 py-2.5 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:border-[#D4AF6A] hover:text-[#E6C98F] whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                      <span>{t.rooms.whatsappBtn}</span>
                    </a>

                    <a
                      href={HOTEL_INFO.phoneHref}
                      aria-label={`${t.rooms.callDeskAria} ${roomCopy.title}`}
                      className="inline-flex min-h-[44px] w-11 items-center justify-center border border-white/15 text-[#D4AF6A] transition-colors hover:border-[#D4AF6A]/50 hover:text-[#E6C98F] shrink-0"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
