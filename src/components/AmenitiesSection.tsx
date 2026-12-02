import { VERIFIED_SERVICES } from '../data/hotelData';

export function AmenitiesSection() {
  return (
    <section id="amenities" className="relative bg-[#060913] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
            Hospitality &amp; Guest Services
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#F5F1E8] [text-wrap:balance]">
            Thoughtful Essentials for an Effortless Stay
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B8C0D0] sm:text-base">
            Every detail at Hotel K Villa is structured around calm comfort, straightforward
            communication, and dependable location access in Sarkhej.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {VERIFIED_SERVICES.map((service) => {
            const colSpan =
              service.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <div
                key={service.index}
                className={`${colSpan} flex flex-col justify-between border border-[#D4AF6A]/20 bg-[#0B1120] p-7 transition-colors duration-200 hover:border-[#D4AF6A]/45 sm:p-9`}
              >
                <div>
                  <span className="font-serif text-2xl font-medium tabular-nums text-[#D4AF6A]">
                    {service.index}.
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F5F1E8]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C9C3B8] sm:text-base">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
