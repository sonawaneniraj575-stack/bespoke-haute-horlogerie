import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Magnetic } from './Magnetic';

interface HeaderProps {
  onNavigate: (target: string) => void;
  onOpenViewing: () => void;
}

const NAV_LINKS = [
  { label: 'CALIBRE', href: '#hero' },
  { label: 'ANATOMY', href: '#exploded-view' },
  { label: 'ATELIER', href: '#craftsmanship' },
];

export function Header({ onNavigate, onOpenViewing }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-700 ${
        scrolled
          ? 'bg-[#0B0C0E]/82 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
        {/* Brand Monogram & Wordmark */}
        <Magnetic strength={0.14}>
          <button
            type="button"
            onClick={() => onNavigate('#hero')}
            className="group flex items-center gap-3.5 text-left cursor-pointer focus:outline-none"
            aria-label="Vanderbilt Genève Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 64 64"
              fill="none"
              className="shrink-0 transition-transform duration-700 ease-out group-hover:scale-105"
            >
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="#C88A65"
                strokeWidth="1.2"
                strokeOpacity="0.65"
              />
              <path
                d="M20 20L32 46L44 20"
                stroke="#F7F5F0"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
              <line
                x1="24"
                y1="32"
                x2="40"
                y2="32"
                stroke="#C88A65"
                strokeWidth="1.2"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="font-luxury text-[13px] tracking-[0.3em] text-[#F7F5F0] sm:text-[14px]">
                VANDERBILT
              </span>
              <span className="mt-1 font-tech text-[9px] font-light tracking-[0.42em] text-[#8E9299]">
                GENÈVE
              </span>
            </div>
          </button>
        </Magnetic>

        {/* Minimalist Magnetic Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-10 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Magnetic key={link.href} strength={0.28}>
              <button
                type="button"
                onClick={() => onNavigate(link.href)}
                className="group relative py-2 font-tech text-[11px] font-light tracking-[0.24em] text-[#8E9299] transition-colors duration-300 hover:text-[#F7F5F0] cursor-pointer focus:outline-none"
              >
                {link.label}
                <span className="absolute bottom-1 left-0 h-px w-0 bg-[#C88A65] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
              </button>
            </Magnetic>
          ))}
        </nav>

        {/* Private Viewing Trigger */}
        <Magnetic strength={0.2}>
          <button
            type="button"
            onClick={onOpenViewing}
            className="group relative overflow-hidden border border-[#C88A65]/45 bg-[#14161A]/50 px-4 py-2.5 font-tech text-[10px] font-normal tracking-[0.22em] text-[#F7F5F0] transition-colors duration-500 hover:border-[#C88A65] hover:bg-[#C88A65]/10 sm:px-5 sm:text-[10.5px] cursor-pointer focus:outline-none"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C88A65] transition-transform duration-500 group-hover:scale-125" />
              <span className="hidden sm:inline">REQUEST PRIVATE VIEWING</span>
              <span className="sm:hidden">PRIVATE VIEWING</span>
            </span>
          </button>
        </Magnetic>
      </div>
    </motion.header>
  );
}
