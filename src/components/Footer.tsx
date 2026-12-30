import { ArrowUpRight } from 'lucide-react';
import { Magnetic } from './Magnetic';

interface FooterProps {
  onOpenViewing: () => void;
  onNavigate: (target: string) => void;
}

export function Footer({ onOpenViewing, onNavigate }: FooterProps) {
  return (
    <footer className="relative w-full bg-[#0B0C0E] hairline-t pt-24 pb-12">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-12 pb-20 lg:flex-row lg:items-end">
          <div>
            <span className="font-tech text-[10px] font-light tracking-[0.32em] text-[#C88A65]">
              RUE DU RHÔNE 42 · GENÈVE
            </span>
            <h2 className="mt-4 font-luxury text-[clamp(2rem,4.6vw,4rem)] leading-[1.08] tracking-[0.14em] text-[#F7F5F0]">
              PRIVATE
              <br />
              ALLOCATION
            </h2>
          </div>

          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={onOpenViewing}
              className="group inline-flex items-center gap-4 border border-[#C88A65]/55 bg-[#14161A]/60 px-8 py-4 font-tech text-[11px] font-light tracking-[0.26em] text-[#F7F5F0] transition-colors duration-500 hover:border-[#C88A65] hover:bg-[#C88A65]/12 cursor-pointer focus:outline-none"
            >
              <span>REQUEST PRIVATE VIEWING</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.2] text-[#C88A65] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>

        {/* Hairline colophon */}
        <div className="hairline-t flex flex-col items-start justify-between gap-6 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6 font-tech text-[10px] font-light tracking-[0.24em] text-[#8E9299]">
            <span className="font-luxury tracking-[0.26em] text-[#F7F5F0]">
              VANDERBILT GENÈVE
            </span>
            <span className="hidden h-3 w-px bg-white/[0.12] sm:block" />
            <button
              type="button"
              onClick={() => onNavigate('#hero')}
              className="transition-colors hover:text-[#F7F5F0] cursor-pointer"
            >
              CALIBRE
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#exploded-view')}
              className="transition-colors hover:text-[#F7F5F0] cursor-pointer"
            >
              ANATOMY
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#craftsmanship')}
              className="transition-colors hover:text-[#F7F5F0] cursor-pointer"
            >
              ATELIER
            </button>
          </div>

          <p className="font-tech text-[10px] font-light tracking-[0.2em] text-[#8E9299]/75 tabular-nums">
            © 2026 VANDERBILT GENÈVE SA · SWISS MADE
          </p>
        </div>
      </div>
    </footer>
  );
}
