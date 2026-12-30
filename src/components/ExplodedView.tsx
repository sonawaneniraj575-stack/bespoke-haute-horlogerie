import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EXPLODED_STAGES } from '../data/horologyData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ExplodedViewProps {
  onJumpToProgress?: (progress: number) => void;
}

export function ExplodedView({ onJumpToProgress }: ExplodedViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const stages = gsap.utils.toArray<HTMLElement>('.exploded-stage-layer');
      const copyLayers = gsap.utils.toArray<HTMLElement>('.exploded-copy-layer');
      const svgOverlays = gsap.utils.toArray<SVGSVGElement>('.exploded-callout-svg');

      // Initialize all stroke-dashoffset paths to their exact measured lengths
      svgOverlays.forEach((svg, sIdx) => {
        const lines = svg.querySelectorAll<SVGPathElement>('.callout-draw-path');
        const dots = svg.querySelectorAll<SVGCircleElement>('.callout-target-dot');
        const rings = svg.querySelectorAll<SVGCircleElement>('.callout-target-ring');
        const labels = svg.querySelectorAll<SVGGElement>('.callout-label-group');

        lines.forEach((line) => {
          const length = line.getTotalLength();
          gsap.set(line, {
            strokeDasharray: length,
            strokeDashoffset: sIdx === 0 ? 0 : length,
          });
        });
        gsap.set(dots, { scale: sIdx === 0 ? 1 : 0, transformOrigin: 'center center' });
        gsap.set(rings, { scale: sIdx === 0 ? 1 : 0, opacity: sIdx === 0 ? 0.55 : 0, transformOrigin: 'center center' });
        gsap.set(labels, { opacity: sIdx === 0 ? 1 : 0, y: sIdx === 0 ? 0 : 8 });
      });

      // Set initial stage states
      stages.forEach((stage, i) => {
        gsap.set(stage, {
          opacity: i === 0 ? 1 : 0,
          scale: i === 0 ? 1 : 1.06,
          zIndex: i + 1,
        });
      });
      copyLayers.forEach((copy, i) => {
        gsap.set(copy, {
          opacity: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 20,
          pointerEvents: i === 0 ? 'auto' : 'none',
        });
      });

      const lastIndexRef = { current: 0 };

      // Master scrubbed ScrollTrigger timeline across the 300vh sticky track
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.05,
          onUpdate: (self) => {
            const p = self.progress;
            setScrollProgress(p);
            const computedIndex = Math.min(
              EXPLODED_STAGES.length - 1,
              Math.floor(p * EXPLODED_STAGES.length)
            );
            if (computedIndex !== lastIndexRef.current) {
              lastIndexRef.current = computedIndex;
              setActiveIndex(computedIndex);
            }
          },
        },
      });

      // Stage dwell & transitions (4 balanced segments over total duration = 4)
      EXPLODED_STAGES.forEach((_, i) => {
        const segStart = i;

        // First stage begins already visible with callouts drawn
        if (i > 0) {
          const prevSvg = svgOverlays[i - 1];
          const prevLines = prevSvg.querySelectorAll<SVGPathElement>('.callout-draw-path');
          const prevDots = prevSvg.querySelectorAll<SVGCircleElement>('.callout-target-dot');
          const prevRings = prevSvg.querySelectorAll<SVGCircleElement>('.callout-target-ring');
          const prevLabels = prevSvg.querySelectorAll<SVGGElement>('.callout-label-group');

          // Retract previous stage callouts
          tl.to(
            prevLabels,
            { opacity: 0, y: -8, duration: 0.16, ease: 'power2.in' },
            segStart - 0.34
          );
          prevLines.forEach((line) => {
            tl.to(
              line,
              { strokeDashoffset: line.getTotalLength(), duration: 0.22, ease: 'power2.in' },
              segStart - 0.32
            );
          });
          tl.to(
            [...prevDots, ...prevRings],
            { scale: 0, opacity: 0, duration: 0.18, ease: 'power2.in' },
            segStart - 0.26
          );

          // Cross-transition previous and current macro plates
          tl.to(
            stages[i - 1],
            { opacity: 0, scale: 0.94, duration: 0.38, ease: 'power2.inOut' },
            segStart - 0.22
          );
          tl.to(
            copyLayers[i - 1],
            { opacity: 0, y: -18, duration: 0.28, ease: 'power2.in' },
            segStart - 0.24
          );

          tl.fromTo(
            stages[i],
            { opacity: 0, scale: 1.07 },
            { opacity: 1, scale: 1, duration: 0.42, ease: 'power2.out' },
            segStart - 0.1
          );
          tl.fromTo(
            copyLayers[i],
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' },
            segStart + 0.02
          );

          // Draw new stage SVG callout lines via stroke-dashoffset
          const curSvg = svgOverlays[i];
          const curLines = curSvg.querySelectorAll<SVGPathElement>('.callout-draw-path');
          const curDots = curSvg.querySelectorAll<SVGCircleElement>('.callout-target-dot');
          const curRings = curSvg.querySelectorAll<SVGCircleElement>('.callout-target-ring');
          const curLabels = curSvg.querySelectorAll<SVGGElement>('.callout-label-group');

          tl.to(
            curDots,
            { scale: 1, opacity: 1, duration: 0.14, ease: 'back.out(1.6)' },
            segStart + 0.12
          );
          tl.to(
            curRings,
            { scale: 1, opacity: 0.55, duration: 0.18, ease: 'power2.out' },
            segStart + 0.14
          );
          curLines.forEach((line, lIdx) => {
            tl.to(
              line,
              { strokeDashoffset: 0, duration: 0.3, ease: 'power2.inOut' },
              segStart + 0.16 + lIdx * 0.05
            );
          });
          tl.to(
            curLabels,
            { opacity: 1, y: 0, duration: 0.22, stagger: 0.05, ease: 'power2.out' },
            segStart + 0.32
          );
        }

        // Gentle breathing dwell inside each stage
        tl.to({}, { duration: 0.38 }, segStart + 0.52);
      });
    },
    { scope: containerRef }
  );

  const handleStageSelect = (idx: number) => {
    if (!containerRef.current || !onJumpToProgress) {
      // Fallback native smooth scroll
      const el = containerRef.current;
      if (!el) return;
      const top = el.offsetTop;
      const scrollable = el.offsetHeight - window.innerHeight;
      const targetProgress = Math.min(0.96, (idx + 0.5) / EXPLODED_STAGES.length);
      window.scrollTo({ top: top + scrollable * targetProgress, behavior: 'smooth' });
      return;
    }
    const targetProgress = idx === 0 ? 0.04 : Math.min(0.95, (idx + 0.42) / EXPLODED_STAGES.length);
    onJumpToProgress(targetProgress);
  };

  return (
    <section
      id="exploded-view"
      ref={containerRef}
      className="relative h-[300vh] w-full bg-[#0B0C0E] hairline-t"
      aria-label="Calibre VG-01 Exploded Mechanical Anatomy"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-[#0B0C0E] pt-20 pb-8">
        {/* Quiet subtle background concentric horology reticle */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07]">
          <div className="h-[min(78vh,680px)] w-[min(78vh,680px)] rounded-full border border-white/60" />
          <div className="absolute h-[min(56vh,490px)] w-[min(56vh,490px)] rounded-full border border-dashed border-[#C88A65]/70" />
        </div>

        {/* Top micro-header */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-3 sm:px-10 lg:px-14">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#C88A65]/80" />
            <span className="font-tech text-[10px] font-light tracking-[0.32em] text-[#8E9299]">
              MECHANICAL ANATOMY · 4-STAGE DECONSTRUCTION
            </span>
          </div>
          <span className="font-tech text-[10px] font-light tracking-[0.24em] text-[#C88A65] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / 04
          </span>
        </div>

        {/* Center macro plate + SVG self-drawing callouts */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-4">
          <div className="relative flex w-full max-w-[1040px] items-center justify-center aspect-[1000/640]">
            {/* 4 stacked macro photography layers */}
            <div className="relative flex h-full w-full items-center justify-center">
              {EXPLODED_STAGES.map((stage) => (
                <div
                  key={stage.code}
                  className="exploded-stage-layer absolute inset-0 flex items-center justify-center will-change-transform"
                >
                  <div className="relative h-[86%] aspect-square overflow-hidden">
                    <img
                      src={stage.image}
                      alt={stage.alt}
                      className="h-full w-full object-cover object-center macro-vignette select-none"
                      draggable={false}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Precision SVG Technical Callout Overlays */}
            {EXPLODED_STAGES.map((stage) => (
              <svg
                key={`svg-${stage.code}`}
                viewBox="0 0 1000 640"
                className="exploded-callout-svg pointer-events-none absolute inset-0 z-20 hidden h-full w-full md:block"
                aria-hidden="true"
              >
                {stage.callouts.map((c) => {
                  const pathD = `M ${c.target.x} ${c.target.y} L ${c.elbow.x} ${c.elbow.y} L ${c.end.x} ${c.end.y}`;
                  const labelX = c.align === 'left' ? c.end.x : c.end.x;
                  const textAnchor = c.align === 'left' ? 'start' : 'end';

                  return (
                    <g key={c.id}>
                      {/* Target reticle pulse ring */}
                      <circle
                        cx={c.target.x}
                        cy={c.target.y}
                        r="11"
                        fill="none"
                        stroke="#C88A65"
                        strokeWidth="0.9"
                        className="callout-target-ring"
                      />
                      {/* Target pinpoint */}
                      <circle
                        cx={c.target.x}
                        cy={c.target.y}
                        r="3"
                        fill="#C88A65"
                        className="callout-target-dot"
                      />
                      {/* Self-drawing callout polyline */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#C88A65"
                        strokeWidth="1"
                        strokeOpacity="0.82"
                        className="callout-draw-path"
                      />
                      {/* Technical annotation block */}
                      <g className="callout-label-group">
                        <text
                          x={labelX}
                          y={c.end.y - 24}
                          textAnchor={textAnchor}
                          fill="#C88A65"
                          fontSize="9.5"
                          fontFamily="Inter, sans-serif"
                          fontWeight="400"
                          letterSpacing="2.4"
                        >
                          {c.label}
                        </text>
                        <text
                          x={labelX}
                          y={c.end.y - 7}
                          textAnchor={textAnchor}
                          fill="#F7F5F0"
                          fontSize="12.5"
                          fontFamily="Inter, sans-serif"
                          fontWeight="300"
                          letterSpacing="0.6"
                        >
                          {c.value}
                        </text>
                        <text
                          x={labelX}
                          y={c.end.y + 16}
                          textAnchor={textAnchor}
                          fill="#8E9299"
                          fontSize="9.5"
                          fontFamily="Inter, sans-serif"
                          fontWeight="300"
                          letterSpacing="0.4"
                        >
                          {c.note}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            ))}

            {/* Left vertical stage selector rail (desktop) */}
            <div className="pointer-events-auto absolute left-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-5 xl:flex">
              {EXPLODED_STAGES.map((stage, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={`rail-${stage.code}`}
                    type="button"
                    onClick={() => handleStageSelect(idx)}
                    className="group flex items-center gap-3 text-left cursor-pointer focus:outline-none"
                    aria-label={`Jump to stage ${stage.code}: ${stage.title}`}
                  >
                    <span
                      className={`h-px transition-all duration-500 ${
                        isActive
                          ? 'w-7 bg-[#C88A65]'
                          : 'w-3 bg-white/20 group-hover:w-5 group-hover:bg-white/50'
                      }`}
                    />
                    <span
                      className={`font-tech text-[10px] font-light tracking-[0.22em] tabular-nums transition-colors duration-300 ${
                        isActive
                          ? 'text-[#F7F5F0]'
                          : 'text-[#8E9299]/60 group-hover:text-[#F7F5F0]/80'
                      }`}
                    >
                      {stage.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom editorial stage caption bar + scroll progress hairline */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="relative h-[118px] sm:h-[96px]">
            {EXPLODED_STAGES.map((stage) => (
              <div
                key={`copy-${stage.code}`}
                className="exploded-copy-layer absolute inset-x-0 bottom-0 grid grid-cols-1 items-end gap-4 sm:grid-cols-12"
              >
                <div className="sm:col-span-6 lg:col-span-5">
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-tech text-[10.5px] font-light tracking-[0.28em] text-[#C88A65] tabular-nums">
                      {stage.code}
                    </span>
                    <h2 className="font-luxury text-[clamp(1.35rem,2.6vw,2.1rem)] tracking-[0.14em] text-[#F7F5F0]">
                      {stage.title}
                    </h2>
                  </div>
                  <p className="mt-1 font-tech text-[10.5px] font-light tracking-[0.24em] text-[#8E9299] uppercase">
                    {stage.subtitle}
                  </p>
                </div>

                <div className="hidden lg:block lg:col-span-4">
                  <p className="font-tech text-[12px] font-light leading-[1.75] text-[#8E9299]">
                    {stage.description}
                  </p>
                </div>

                <div className="flex items-end gap-8 sm:col-span-6 sm:justify-end lg:col-span-3">
                  <div>
                    <p className="font-tech text-[9px] font-light tracking-[0.26em] text-[#8E9299]">
                      {stage.metricLabel}
                    </p>
                    <p className="mt-1 font-tech text-[12px] font-light tracking-[0.14em] text-[#F7F5F0] tabular-nums">
                      {stage.metricValue}
                    </p>
                  </div>
                  <div className="h-7 w-px bg-white/[0.1]" />
                  <div>
                    <p className="font-tech text-[9px] font-light tracking-[0.26em] text-[#8E9299]">
                      {stage.secondaryMetricLabel}
                    </p>
                    <p className="mt-1 font-tech text-[12px] font-light tracking-[0.14em] text-[#C88A65] tabular-nums">
                      {stage.secondaryMetricValue}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Hairline progress bar + clickable stage steps (tablet/mobile friendly) */}
          <div className="mt-6 flex items-center gap-4">
            <div className="relative h-px flex-1 bg-white/[0.08]">
              <div
                className="absolute inset-y-0 left-0 bg-[#C88A65] transition-[width] duration-100 ease-linear"
                style={{ width: `${Math.max(4, scrollProgress * 100)}%` }}
              />
            </div>
            <div className="flex items-center gap-3 md:gap-4">
              {EXPLODED_STAGES.map((stage, idx) => (
                <button
                  key={`dot-${stage.code}`}
                  type="button"
                  onClick={() => handleStageSelect(idx)}
                  className={`font-tech text-[9.5px] font-light tracking-[0.2em] tabular-nums transition-colors duration-300 cursor-pointer focus:outline-none ${
                    activeIndex === idx
                      ? 'text-[#C88A65]'
                      : 'text-[#8E9299]/55 hover:text-[#F7F5F0]'
                  }`}
                >
                  {stage.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
