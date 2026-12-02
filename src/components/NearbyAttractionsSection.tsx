import { NEARBY_ATTRACTIONS } from '../data/hotelData';

export function NearbyAttractionsSection() {
  return (
    <section id="attractions" className="relative bg-[#F8F5EE] py-20 text-[#0B1120] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B1120]/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#8E6B2B]">
              Sarkhej &amp; Greater Ahmedabad
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#0B1120] [text-wrap:balance]">
              Notable Landmarks &amp; Corridors Nearby
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
            Conveniently situated near Ujala Circle, Hotel K Villa links guests to Sarkhej’s
            architectural heritage and Ahmedabad’s primary commercial arteries.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#0B1120]/12 border-b border-[#0B1120]/12">
          {NEARBY_ATTRACTIONS.map((place) => (
            <div
              key={place.index}
              className="grid grid-cols-1 gap-4 py-7 transition-colors duration-200 hover:bg-[#0B1120]/[0.025] md:grid-cols-12 md:items-baseline md:px-4"
            >
              <div className="md:col-span-1">
                <span className="font-serif text-xl font-semibold tabular-nums text-[#8E6B2B]">
                  {place.index}.
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif text-2xl font-semibold text-[#0B1120]">
                  {place.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#8E6B2B]">{place.area}</p>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-[#333B4D] sm:text-base">
                  {place.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
