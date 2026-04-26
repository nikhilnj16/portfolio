"use client";

import { useEffect, useRef } from "react";

type CursorState = "default" | "button" | "project" | "tag";

export default function CursorManager() {
  const dotRef   = useRef<HTMLDivElement>(null);
  const ringRef  = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const mouse    = useRef({ x: -400, y: -400 });
  const ring     = useRef({ x: -400, y: -400 });
  const state    = useRef<CursorState>("default");
  const raf      = useRef(0);
  const visible  = useRef(false);

  useEffect(() => {
    // Only on pointer-fine devices (not touch)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };

      if (!visible.current) {
        visible.current = true;
        ring.current = { x: e.clientX, y: e.clientY };
        if (dotRef.current)  dotRef.current.style.opacity  = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }

      const el = e.target as Element | null;
      const cursorEl = el?.closest("[data-cursor]");
      state.current = (cursorEl?.getAttribute("data-cursor") as CursorState) ?? "default";
    };

    const tick = () => {
      const dot   = dotRef.current;
      const ringEl = ringRef.current;
      const label  = labelRef.current;
      if (!dot || !ringEl) { raf.current = requestAnimationFrame(tick); return; }

      const mx = mouse.current.x;
      const my = mouse.current.y;

      // Lagged ring lerp
      ring.current.x += (mx - ring.current.x) * 0.11;
      ring.current.y += (my - ring.current.y) * 0.11;

      // Always position dot at exact cursor
      dot.style.left = `${mx}px`;
      dot.style.top  = `${my}px`;

      // Ring at lagged position
      ringEl.style.left = `${ring.current.x}px`;
      ringEl.style.top  = `${ring.current.y}px`;

      const s = state.current;

      if (s === "button") {
        dot.style.width        = "0px";
        dot.style.height       = "0px";
        dot.style.borderRadius = "50%";
        dot.style.opacity      = "0";
        ringEl.style.width        = "56px";
        ringEl.style.height       = "56px";
        ringEl.style.borderRadius = "50%";
        ringEl.style.background   = "rgba(0,180,255,0.12)";
        ringEl.style.borderColor  = "rgba(0,180,255,0.8)";
        if (label) label.style.opacity = "1";
      } else if (s === "project") {
        dot.style.width        = "0px";
        dot.style.height       = "0px";
        dot.style.opacity      = "0";
        ringEl.style.width        = "72px";
        ringEl.style.height       = "26px";
        ringEl.style.borderRadius = "6px";
        ringEl.style.background   = "rgba(0,180,255,0.08)";
        ringEl.style.borderColor  = "rgba(0,180,255,0.5)";
        if (label) label.style.opacity = "0";
      } else if (s === "tag") {
        dot.style.width        = "14px";
        dot.style.height       = "14px";
        dot.style.borderRadius = "2px";
        dot.style.opacity      = "1";
        ringEl.style.width        = "0px";
        ringEl.style.height       = "0px";
        ringEl.style.background   = "transparent";
        if (label) label.style.opacity = "0";
      } else {
        // default
        dot.style.width        = "10px";
        dot.style.height       = "10px";
        dot.style.borderRadius = "50%";
        dot.style.opacity      = "1";
        ringEl.style.width        = "32px";
        ringEl.style.height       = "32px";
        ringEl.style.borderRadius = "50%";
        ringEl.style.background   = "transparent";
        ringEl.style.borderColor  = "rgba(0,180,255,0.45)";
        if (label) label.style.opacity = "0";
      }

      raf.current = requestAnimationFrame(tick);
    };

    document.documentElement.style.cursor = "none";
    document.addEventListener("mousemove", onMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      document.documentElement.style.cursor = "";
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position:      "fixed",
          top:           0,
          left:          0,
          width:         "10px",
          height:        "10px",
          backgroundColor: "#00b4ff",
          borderRadius:  "50%",
          pointerEvents: "none",
          zIndex:        100000,
          opacity:       0,
          transform:     "translate(-50%, -50%)",
          transition:    "width 0.18s ease, height 0.18s ease, border-radius 0.18s ease, opacity 0.15s ease",
          boxShadow:     "0 0 6px rgba(0,180,255,0.7)",
          willChange:    "left, top, width, height",
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position:      "fixed",
          top:           0,
          left:          0,
          width:         "32px",
          height:        "32px",
          border:        "1px solid rgba(0,180,255,0.45)",
          borderRadius:  "50%",
          pointerEvents: "none",
          zIndex:        99999,
          opacity:       0,
          transform:     "translate(-50%, -50%)",
          display:       "flex",
          alignItems:    "center",
          justifyContent:"center",
          transition:    "width 0.22s cubic-bezier(0.34,1.56,0.64,1), height 0.22s cubic-bezier(0.34,1.56,0.64,1), border-radius 0.22s ease, background 0.18s ease",
          willChange:    "left, top, width, height",
        }}
      >
        <span
          ref={labelRef}
          style={{
            fontSize:       "0.55rem",
            fontFamily:     "var(--font-mono)",
            color:          "#fff",
            letterSpacing:  "0.12em",
            textTransform:  "uppercase",
            opacity:        0,
            transition:     "opacity 0.18s ease",
            pointerEvents:  "none",
            userSelect:     "none",
            whiteSpace:     "nowrap",
          }}
        >
          VIEW
        </span>
      </div>
    </>
  );
}
