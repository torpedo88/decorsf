"use client";

import { useEffect, useState } from "react";

export type DeviceCaps = {
  isMobile: boolean;
  reducedMotion: boolean;
  ready: boolean;
};

// Detects mobile + reduced-motion so the 3D scene can scale quality / provide
// a calmer fallback (Quick Ref §3 perf, §1 reduced-motion).
export function useDevice(): DeviceCaps {
  const [caps, setCaps] = useState<DeviceCaps>({
    isMobile: false,
    reducedMotion: false,
    ready: false,
  });

  useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 768px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () =>
      setCaps({
        isMobile: mqMobile.matches,
        reducedMotion: mqMotion.matches,
        ready: true,
      });

    update();
    mqMobile.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqMobile.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  return caps;
}
