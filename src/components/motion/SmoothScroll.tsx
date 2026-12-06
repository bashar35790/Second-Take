"use client";

import "lenis/dist/lenis.css";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, type ReactNode, type RefObject } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

interface SmoothScrollRouteSyncProps {
  lenisRef: RefObject<Lenis | null>;
}

function SmoothScrollRouteSync({ lenisRef }: SmoothScrollRouteSyncProps) {
  const pathname = usePathname();
  const previousPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (previousPathnameRef.current === null) {
      previousPathnameRef.current = pathname;
      return;
    }

    if (previousPathnameRef.current === pathname) {
      return;
    }

    previousPathnameRef.current = pathname;

    const lenis = lenisRef.current;
    const hash = window.location.hash;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { immediate: false });
        } else {
          target.scrollIntoView();
        }
        return;
      }
    }

    if (lenis) {
      lenis.reset();
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [lenisRef, pathname]);

  return null;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const destroyLenis = () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const initLenis = () => {
      if (mediaQuery.matches || lenisRef.current) {
        return;
      }

      lenisRef.current = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        smoothWheel: true,
        anchors: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      });
    };

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        destroyLenis();
      } else {
        initLenis();
      }
    };

    initLenis();
    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handlePreferenceChange);
      destroyLenis();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <SmoothScrollRouteSync lenisRef={lenisRef} />
      </Suspense>
      {children}
    </MotionConfig>
  );
}
