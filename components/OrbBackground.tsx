"use client";

import dynamic from "next/dynamic";
import type { Colors } from "@/lib/types";

// Dynamic import with SSR disabled — Three.js requires browser APIs
const OrbCanvas = dynamic(() => import("./OrbShader"), {
  ssr: false,
  loading: () => null, // No flash — just renders when ready
});

interface OrbBackgroundProps {
  colors?: Colors;
  noise?: number;
}

export function OrbBackground({ colors, noise }: OrbBackgroundProps) {
  return (
    <div className="orb-bg">
      <OrbCanvas colors={colors} noise={noise} />
    </div>
  );
}
