import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ExplodedView } from './components/ExplodedView';
import { SpecTicker } from './components/SpecTicker';
import { CraftsmanshipGrid } from './components/CraftsmanshipGrid';
import { Footer } from './components/Footer';
import { PrivateViewingModal } from './components/PrivateViewingModal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [viewingOpen, setViewingOpen] = useState(false);

  // Sync Lenis smooth momentum scrolling directly with GSAP's ticker
  useGSAP(
    () => {
      const lenis = new Lenis({
        lerp: 0.07,
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.2,
      });

      lenisRef.current = lenis;

      const handleLenisScroll = () => {
        ScrollTrigger.update();
      };

      lenis.on('scroll', handleLenisScroll);

      const updateRaf = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updateRaf);
      gsap.ticker.lagSmoothing(0);

      // Refresh ScrollTrigger cleanly after fonts/images settle
      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 300);

      return () => {
        window.clearTimeout(refreshTimer);
        gsap.ticker.remove(updateRaf);
        lenis.off('scroll', handleLenisScroll);
        lenis.destroy();
        lenisRef.current = null;
      };
    },
    { scope: appRef }
  );

  // Pause Lenis background scrolling while private viewing modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (viewingOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [viewingOpen]);

  const handleNavigate = (target: string) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, {
        duration: 1.5,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToExplodedProgress = (progress: number) => {
    const section = document.getElementById('exploded-view');
    if (!section) return;
    const top = section.offsetTop;
    const scrollable = Math.max(0, section.offsetHeight - window.innerHeight);
    const targetY = top + scrollable * progress;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, {
        duration: 1.35,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={appRef}
      className="min-h-screen w-full bg-[#0B0C0E] text-[#F7F5F0]"
    >
      <Header
        onNavigate={handleNavigate}
        onOpenViewing={() => setViewingOpen(true)}
      />

      <main>
        <HeroSection onExplore={() => handleNavigate('#exploded-view')} />
        <ExplodedView onJumpToProgress={handleJumpToExplodedProgress} />
        <SpecTicker />
        <CraftsmanshipGrid onOpenViewing={() => setViewingOpen(true)} />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenViewing={() => setViewingOpen(true)}
      />

      <PrivateViewingModal
        isOpen={viewingOpen}
        onClose={() => setViewingOpen(false)}
      />
    </div>
  );
}

export default App;
