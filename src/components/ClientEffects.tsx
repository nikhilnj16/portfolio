"use client";

import dynamic from "next/dynamic";

const CursorManager = dynamic(() => import("./CursorManager"), { ssr: false });
const GlowTrail     = dynamic(() => import("./GlowTrail"),     { ssr: false });

/** Thin client wrapper so `ssr:false` dynamic imports work inside a Server Component page */
export default function ClientEffects() {
  return (
    <>
      <CursorManager />
      <GlowTrail />
    </>
  );
}
