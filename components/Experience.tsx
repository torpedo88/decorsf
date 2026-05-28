"use client";

import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { Scene } from "@/components/three/Scene";
import { useDevice } from "@/lib/useDevice";
import { initScrollTracking } from "@/lib/scroll";

// Fixed full-viewport 3D backdrop. Content scrolls as normal DOM on top; the
// camera flies through the scene in sync via shared scroll progress.
export function Experience() {
  const { isMobile, reducedMotion, ready } = useDevice();

  useEffect(() => initScrollTracking(), []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(120% 80% at 50% 0%, #16100a 0%, #0a0806 55%, #060403 100%)",
      }}
    >
      {ready && (
        <Canvas
          dpr={isMobile ? [1, 1.4] : [1, 2]}
          gl={{ antialias: !isMobile, powerPreference: "high-performance" }}
          camera={{ position: [0, 0.3, 8], fov: 50 }}
        >
          <Suspense fallback={null}>
            <Scene isMobile={isMobile} reducedMotion={reducedMotion} />
            {!isMobile && !reducedMotion && (
              <EffectComposer>
                <Bloom
                  intensity={1.1}
                  luminanceThreshold={0.35}
                  luminanceSmoothing={0.9}
                  mipmapBlur
                />
                <Vignette eskil={false} offset={0.25} darkness={0.85} />
              </EffectComposer>
            )}
          </Suspense>
        </Canvas>
      )}
      {/* legibility scrim so overlay text stays readable over the scene */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,8,6,0.2) 0%, rgba(10,8,6,0.55) 40%, rgba(10,8,6,0.78) 100%)",
        }}
      />
    </div>
  );
}
