'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    AOS?: {
      init: (opts: Record<string, unknown>) => void;
      refresh: () => void;
    };
    Lenis?: new (opts: Record<string, unknown>) => {
      raf: (time: number) => void;
      on: (event: string, cb: (e: { scroll: number }) => void) => void;
      destroy: () => void;
    };
  }
}

export default function SmoothScrollAOS() {
  const pathname = usePathname();

  useEffect(() => {
    let rafId = 0;
    let lenisInstance: InstanceType<NonNullable<Window['Lenis']>> | null = null;
    let aosInitialized = false;

    const initLibraries = () => {
      if (window.AOS && !aosInitialized) {
        aosInitialized = true;
        window.AOS.init({
          duration: 1000,
          once: true,
          easing: 'ease-out-quad',
        });
      }

      if (window.Lenis && !lenisInstance) {
        lenisInstance = new window.Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 2,
          infinite: false,
        });

        const raf = (time: number) => {
          lenisInstance?.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      }
    };

    // Wait until after React hydration + PageLoader fade-out before AOS mutates [data-aos] classes
    const initTimer = setTimeout(initLibraries, 650);
    const retryTimer = setTimeout(initLibraries, 1200);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(retryTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance) lenisInstance.destroy();
    };
  }, []);

  useEffect(() => {
    if (window.AOS) {
      window.AOS.refresh();
    }
  }, [pathname]);

  return null;
}
