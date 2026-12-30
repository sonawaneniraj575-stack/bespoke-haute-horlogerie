import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown } from 'lucide-react';
import { Magnetic } from './Magnetic';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  onExplore: () => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Heavy, deliberate Swiss vault entrance choreography
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        '.hero-watch-visual',
        { scale: 1.07, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.85, ease: 'power2.out' }
      )
        .fromTo(
          '.hero-reveal',
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.15, stagger: 0.12 },
          '-=1.25'
        )
        .fromTo(
          '.hero-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: 'power3.inOut' },
          '-=0.95'
        );

      // Subtle scroll-linked parallax depth on the hero timepiece
      gsap.to('.hero-watch-visual', {
        yPercent: 10,
        scale: 0.96,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-copy-layer', {
        yPercent: -16,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '75% top',
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0B0C0E] pt-24 pb-10"
    >
      {/* Ambient watch photography seamlessly fading into obsidian matte black */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="hero-watch-visual relative h-full w-full max-w-[1600px]">
          <img
            src="/images/hero-watch.jpg"
            alt="Vanderbilt Genève Calibre VG-01 flying tourbillon timepiece"
            className="h-full w-full object-cover object-center opacity-95"
            loading="eager"
          />
          {/* Deep matte vignette ensuring pure obsidian margins and crisp typography legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 72% at 50% 48%, rgba(11,12,14,0.06) 0%, rgba(11,12,14,0.58) 64%, #0B0C0E 96%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-56"
            style={{
              background:
                'linear-gradient(to top, #0B0C0E 10%, rgba(11,12,14,0.72) 55%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-36"
            style={{
              background:
                'linear-gradient(to bottom, #0B0C0E 5%, rgba(11,12,14,0.45) 60%, transparent 100%)',
            }}
          />
        </div>
      </div>

      {/* Top quiet vault coordinate rail */}
      <div className="hero-copy-layer relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-6 sm:px-10 lg:px-14">
        <p className="hero-reveal font-tech text-[10px] font-light tracking-[0.28em] text-[#8E9299] tabular-nums">
          46°12′14″N · 06°08′52″E
        </p>
        <p className="hero-reveal hidden font-tech text-[10px] font-light tracking-[0.28em] text-[#C88A65]/90 sm:block">
          REF. VG-01 · 24 NUMBERED EDITIONS
        </p>
      </div>

      {/* Bottom monumental editorial lockup */}
      <div className="hero-copy-layer relative z-10 mx-auto mt-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="hero-reveal mb-5 flex items-center gap-4">
              <span className="hero-line block h-px w-10 origin-left bg-[#C88A65]" />
              <span className="font-tech text-[10px] font-light tracking-[0.34em] text-[#C88A65]">
                CALIBRE VG-01 · FLYING TOURBILLON
              </span>
            </div>

            <h1 className="hero-reveal font-luxury text-[clamp(2.5rem,6.4vw,5.4rem)] leading-[1.03] tracking-[0.14em] text-[#F7F5F0]">
              SILENCE,
              <br />
              <span className="text-[#F7F5F0]/90">MEASURED.</span>
            </h1>
          </div>

          <div className="flex flex-col items-start justify-end gap-6 lg:col-span-4 lg:items-end lg:text-right">
            <p className="hero-reveal max-w-[330px] font-tech text-[13px] font-light leading-[1.85] tracking-[0.02em] text-[#8E9299]">
              Hand-assembled in a quiet vault off Rue du Rhône. Smoked Grade-5
              titanium, eighteen-karat rose gold, and a 0.29-gram flying
              tourbillon regulated over fourteen days.
            </p>

            <div className="hero-reveal flex items-center gap-6">
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={onExplore}
                  className="group inline-flex items-center gap-3.5 border-b border-white/[0.16] pb-2 font-tech text-[10.5px] font-light tracking-[0.28em] text-[#F7F5F0] transition-colors duration-500 hover:border-[#C88A65] hover:text-[#C88A65] cursor-pointer focus:outline-none"
                >
                  <span>ENTER ANATOMY</span>
                  <ArrowDown className="h-3.5 w-3.5 stroke-[1.25] transition-transform duration-500 group-hover:translate-y-1" />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
