import { useRef, type MouseEvent, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Compass, ShieldCheck, ArrowUpRight, Clock } from 'lucide-react';
import { FINISHING_DISCIPLINES } from '../data/horologyData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SpotlightCellProps {
  children: ReactNode;
  className?: string;
}

/**
 * Hairline Bento cell with subtle radial spotlight tracking following mouse cursor.
 */
function SpotlightCell({ children, className = '' }: SpotlightCellProps) {
  const cellRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  return (
    <div
      ref={cellRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-cell overflow-hidden ${className}`}
    >
      <div className="relative z-10 flex h-full w-full flex-col">
        {children}
      </div>
    </div>
  );
}

interface CraftsmanshipGridProps {
  onOpenViewing: () => void;
}

export function CraftsmanshipGrid({ onOpenViewing }: CraftsmanshipGridProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.craft-bar-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.15,
          stagger: 0.1,
          ease: 'power3.out',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: '.craft-bars-container',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.craft-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.craft-grid-frame',
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      className="relative w-full bg-[#0B0C0E] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section header */}
        <div className="mb-14 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3.5">
              <span className="h-px w-8 bg-[#C88A65]" />
              <span className="font-tech text-[10px] font-light tracking-[0.32em] text-[#C88A65]">
                SAVOIR-FAIRE · GENÈVE
              </span>
            </div>
            <h2 className="font-luxury text-[clamp(1.9rem,4vw,3.3rem)] leading-[1.08] tracking-[0.12em] text-[#F7F5F0]">
              THE DISCIPLINE
              <br />
              OF STILLNESS
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="ml-auto max-w-[380px] font-tech text-[13px] font-light leading-[1.85] text-[#8E9299]">
              Zero CNC finishing shortcuts. Each bridge, bevel, and escapement
              surface receives four hundred and ten hours of unhurried bench
              craft prior to casing inside our Geneva vault.
            </p>
          </div>
        </div>

        {/* Hairline Bento Grid (1px solid rgba(255,255,255,0.08) shared internal borders) */}
        <div
          className="craft-grid-frame grid grid-cols-1 gap-px bg-white/[0.08] lg:grid-cols-12"
          style={{ border: '1px solid rgba(255,255,255,0.08)' }}
        >
          {/* Featured wide macro detail cell */}
          <SpotlightCell className="craft-stagger lg:col-span-7 lg:row-span-2 min-h-[380px] sm:min-h-[460px]">
            <div className="relative h-full w-full flex-1 overflow-hidden">
              <img
                src="/images/stage-caseback.jpg"
                alt="Hand-finished Côtes de Genève bridges and rose gold gear train macro detail"
                className="h-full w-full scale-[1.32] object-cover object-[56%_44%] opacity-75 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.38]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,12,14,0.35) 0%, rgba(11,12,14,0.18) 38%, rgba(11,12,14,0.92) 92%)',
                }}
              />

              <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[9.5px] font-light tracking-[0.28em] text-[#C88A65]">
                    MACRO 14:1 · BRIDGE ARCHITECTURE
                  </span>
                  <span className="font-tech text-[9.5px] font-light tracking-[0.22em] text-[#8E9299] tabular-nums">
                    Ø 32.8 MM
                  </span>
                </div>

                <div>
                  <h3 className="font-luxury text-[clamp(1.35rem,2.4vw,1.9rem)] tracking-[0.12em] text-[#F7F5F0]">
                    Hand-Beveled German Silver
                  </h3>
                  <p className="mt-3 max-w-[460px] font-tech text-[12.5px] font-light leading-[1.8] text-[#8E9299]">
                    Unplated maillechort bridges are treated with dark ruthenium
                    after hand-filing forty-two sharp interior angles—each
                    checked under 20× binocular magnification before a single
                    screw is flame-blued.
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCell>

          {/* Top-right metric trio cell */}
          <SpotlightCell className="craft-stagger lg:col-span-5 p-8 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="font-tech text-[9.5px] font-light tracking-[0.28em] text-[#8E9299]">
                CHRONOMETRIC RESERVE
              </span>
              <Clock className="h-3.5 w-3.5 stroke-[1.2] text-[#C88A65]/80" />
            </div>

            <div className="mt-10 flex items-baseline gap-3">
              <span className="font-luxury text-[clamp(3rem,5vw,4.4rem)] leading-none tracking-[0.06em] text-[#F7F5F0] tabular-nums">
                410
              </span>
              <span className="font-tech text-[11px] font-light tracking-[0.24em] text-[#C88A65]">
                HOURS / PIECE
              </span>
            </div>

            <p className="mt-5 font-tech text-[12px] font-light leading-[1.75] text-[#8E9299]">
              Dedicated exclusively to hand finishing, poise adjustment, and
              six-position thermal regulation between 8°C and 38°C.
            </p>
          </SpotlightCell>

          {/* Bottom-right finishing breakdown cell */}
          <SpotlightCell className="craft-stagger craft-bars-container lg:col-span-5 p-8 sm:p-10">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-tech text-[9.5px] font-light tracking-[0.28em] text-[#8E9299]">
                BENCH ALLOCATION
              </span>
              <span className="font-tech text-[9.5px] font-light tracking-[0.22em] text-[#C88A65] tabular-nums">
                100% HAND
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {FINISHING_DISCIPLINES.map((disc) => (
                <div key={disc.name}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-4">
                    <span className="font-tech text-[11.5px] font-light tracking-[0.02em] text-[#F7F5F0]/90">
                      {disc.name}
                    </span>
                    <span className="shrink-0 font-tech text-[11px] font-light tracking-[0.1em] text-[#8E9299] tabular-nums">
                      {disc.hours}h
                    </span>
                  </div>
                  <div className="h-px w-full bg-white/[0.08]">
                    <div
                      className="craft-bar-fill h-px bg-[#C88A65]"
                      style={{ width: `${disc.share * 2.4}%`, maxWidth: '100%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCell>

          {/* Lower row: 3 equal hairline cells */}
          <SpotlightCell className="craft-stagger lg:col-span-4 p-8 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="font-tech text-[9.5px] font-light tracking-[0.28em] text-[#8E9299]">
                METALLURGY
              </span>
              <Compass className="h-3.5 w-3.5 stroke-[1.2] text-[#C88A65]/80" />
            </div>
            <h3 className="mt-8 font-luxury text-[18px] tracking-[0.12em] text-[#F7F5F0]">
              Grade-5 Smoked Titanium
            </h3>
            <p className="mt-3 font-tech text-[12px] font-light leading-[1.8] text-[#8E9299]">
              Hardened through vapor deposition to a quiet anthracite sheen.
              Paired with solid 5N rose gold crown, indices, and inner bevel—42%
              lighter than traditional gold cases.
            </p>
            <div className="mt-auto pt-8 flex items-center justify-between border-t border-white/[0.06] font-tech text-[10px] font-light tracking-[0.22em] text-[#8E9299] tabular-nums">
              <span>MASS (HEAD)</span>
              <span className="text-[#F7F5F0]">38.4 GRAMS</span>
            </div>
          </SpotlightCell>

          <SpotlightCell className="craft-stagger lg:col-span-4 p-8 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="font-tech text-[9.5px] font-light tracking-[0.28em] text-[#8E9299]">
                PROVENANCE
              </span>
              <ShieldCheck className="h-3.5 w-3.5 stroke-[1.2] text-[#C88A65]/80" />
            </div>
            <h3 className="mt-8 font-luxury text-[18px] tracking-[0.12em] text-[#F7F5F0]">
              Vault Serial Registry
            </h3>
            <p className="mt-3 font-tech text-[12px] font-light leading-[1.8] text-[#8E9299]">
              Every Calibre VG-01 carries an individual movement number logged
              in our Rue du Rhône archive. Lifetime mechanical servicing is
              guaranteed for the registered custodian.
            </p>
            <div className="mt-auto pt-8 flex items-center justify-between border-t border-white/[0.06] font-tech text-[10px] font-light tracking-[0.22em] text-[#8E9299] tabular-nums">
              <span>TOLERANCE</span>
              <span className="text-[#F7F5F0]">-0.8 / +1.2 S/DAY</span>
            </div>
          </SpotlightCell>

          <SpotlightCell className="craft-stagger lg:col-span-4 p-8 sm:p-10 bg-[#14161A]/45">
            <div className="flex items-center justify-between">
              <span className="font-tech text-[9.5px] font-light tracking-[0.28em] text-[#C88A65]">
                ANNUAL ALLOCATION
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C88A65]" />
            </div>
            <h3 className="mt-8 font-luxury text-[18px] tracking-[0.12em] text-[#F7F5F0]">
              24 Pieces Worldwide
            </h3>
            <p className="mt-3 font-tech text-[12px] font-light leading-[1.8] text-[#8E9299]">
              Never offered online or through multi-brand retail. Private salon
              inspections are arranged directly with the maison in Geneva,
              Zurich, or Mayfair.
            </p>
            <button
              type="button"
              onClick={onOpenViewing}
              className="group mt-auto inline-flex items-center justify-between border-t border-white/[0.08] pt-8 text-left font-tech text-[10.5px] font-light tracking-[0.24em] text-[#F7F5F0] transition-colors duration-300 hover:text-[#C88A65] cursor-pointer focus:outline-none"
            >
              <span>INQUIRE ON ALLOCATION</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.25] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </SpotlightCell>
        </div>
      </div>
    </section>
  );
}
