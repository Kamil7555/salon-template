"use client";

import { useState, useEffect, useRef } from "react";

interface UseScrollNavbarConfig {
  topZone?: number;
}

export function useScrollNavbar({ topZone = 50 }: UseScrollNavbarConfig = {}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentY = window.scrollY;
          setIsScrolled(currentY > topZone);
          setIsVisible(currentY < topZone || currentY < lastScrollY.current);
          lastScrollY.current = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [topZone]);

  return { isScrolled, isVisible };
}
