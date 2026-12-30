import { SPEC_TICKER_ITEMS } from '../data/horologyData';

export function SpecTicker() {
  // Duplicate array for seamless infinite horizontal loop
  const items = [...SPEC_TICKER_ITEMS, ...SPEC_TICKER_ITEMS];

  return (
    <section
      aria-label="Technical horology specifications"
      className="relative w-full overflow-hidden bg-[#14161A]/55 hairline-t hairline-b py-5"
    >
      {/* Edge fade masks so ticker melts quietly into obsidian flanks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0B0C0E] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0B0C0E] to-transparent" />

      <div className="flex w-max animate-horology-ticker items-center">
        {items.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex items-center whitespace-nowrap"
          >
            <div className="flex items-baseline gap-3 px-8 sm:px-10">
              <span className="font-tech text-[9.5px] font-light tracking-[0.28em] text-[#8E9299]">
                {item.label}
              </span>
              <span className="font-tech text-[12px] font-light tracking-[0.14em] text-[#F7F5F0] tabular-nums">
                {item.value}
              </span>
            </div>
            <span
              className="h-1 w-1 rotate-45 bg-[#C88A65]/55"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
