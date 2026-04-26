"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useInView, motion } from "framer-motion";

/* ─── Tag with repulsion field ─────────────────────────────────────────── */

const REPULSION_RADIUS   = 88;   // px — how close before they flee
const REPULSION_STRENGTH = 64;   // px — maximum displacement
const SPRING_SPEED       = 0.085; // lower = more spring
const ROT_FACTOR         = 0.18; // rotation per-px of displacement

interface AntitgravityTagProps {
  label: string;
  accent?: boolean;
}

function AntitgravityTag({ label, accent }: AntitgravityTagProps) {
  const ref    = useRef<HTMLSpanElement>(null);
  const pos    = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const rot    = useRef(0);
  const rotTgt = useRef(0);
  const rafId  = useRef(0);
  const alive  = useRef(false);

  const animate = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    pos.current.x += (target.current.x - pos.current.x) * SPRING_SPEED;
    pos.current.y += (target.current.y - pos.current.y) * SPRING_SPEED;
    rot.current   += (rotTgt.current   - rot.current)   * SPRING_SPEED;

    const dx = pos.current.x;
    const dy = pos.current.y;

    el.style.transform    = `translate(${dx}px, ${dy}px) rotate(${rot.current}deg)`;

    const fleeing = Math.hypot(dx, dy) > 0.4;
    el.style.borderColor  = fleeing ? "rgba(0,180,255,0.75)" : "";
    el.style.color        = fleeing ? "var(--accent)"         : "";
    el.style.boxShadow    = fleeing ? "0 0 12px rgba(0,180,255,0.25)" : "";

    const settled =
      Math.abs(pos.current.x - target.current.x) < 0.05 &&
      Math.abs(pos.current.y - target.current.y) < 0.05 &&
      Math.abs(rot.current   - rotTgt.current)   < 0.05;

    if (!settled || target.current.x !== 0 || target.current.y !== 0) {
      rafId.current = requestAnimationFrame(animate);
    } else {
      alive.current = false;
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = e.clientX - cx;
      const dy   = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < REPULSION_RADIUS) {
        const force = (1 - dist / REPULSION_RADIUS) * REPULSION_STRENGTH;
        const angle = Math.atan2(dy, dx);
        target.current.x = -Math.cos(angle) * force;
        target.current.y = -Math.sin(angle) * force;
        // Rotation: swings away from approach direction
        rotTgt.current   = -Math.cos(angle) * force * ROT_FACTOR;
      } else {
        target.current.x = 0;
        target.current.y = 0;
        rotTgt.current   = 0;
      }

      if (!alive.current) {
        alive.current = true;
        rafId.current = requestAnimationFrame(animate);
      }
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [animate]);

  return (
    <span
      ref={ref}
      data-cursor="tag"
      className={accent ? "tech-tag-accent" : "tech-tag"}
      style={{
        display:    "inline-flex",
        willChange: "transform",
        transition: "border-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease",
        cursor:     "none",
      }}
    >
      {label}
    </span>
  );
}

/* ─── Grid data ─────────────────────────────────────────────────────────── */

const techGrid = [
  {
    category:    "FRONTEND",
    items:       ["React", "Next.js", "TypeScript", "Tailwind", "HTML/CSS"],
    highlighted: [] as string[],
  },
  {
    category:    "BACKEND",
    items:       ["Node.js", "Express", "REST APIs", "GraphQL"],
    highlighted: [] as string[],
  },
  {
    category:    "DATABASE",
    items:       ["MongoDB", "PostgreSQL", "Redis"],
    highlighted: [] as string[],
  },
  {
    category:    "TOOLS",
    items:       ["Git", "Docker", "Figma", "Postman"],
    highlighted: [] as string[],
  },
  {
    category:    "LANGUAGES",
    items:       ["JavaScript", "TypeScript", "Python", "C++"],
    highlighted: ["JavaScript", "TypeScript", "Python", "C++"],
  },
  {
    category:    "OTHER",
    items:       ["DSA", "System Design", "UI/UX"],
    highlighted: [] as string[],
  },
];

/* ─── Section ───────────────────────────────────────────────────────────── */

export default function TechStack() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  // null means no cell selected; clicking a selected cell deselects it
  const [activeCategory, setActiveCategory] = useState<string | null>("LANGUAGES");

  return (
    <section
      id="tech"
      ref={ref}
      style={{ borderTop: "1px solid #1a1a1a", backgroundColor: "var(--bg-primary)" }}
    >
      {/* Section label row */}
      <div
        className="flex items-center gap-4"
        style={{ borderBottom: "1px solid #1a1a1a", padding: "16px 48px" }}
      >
        <span className="section-label">02</span>
        <div className="flex-1 h-px" style={{ backgroundColor: "#1a1a1a" }} />
      </div>

      {/* Heading row */}
      <div
        style={{
          padding:         "64px 48px 48px",
          display:         "flex",
          alignItems:      "flex-end",
          justifyContent:  "space-between",
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily:    "var(--font-display)",
            fontWeight:    900,
            fontSize:      "clamp(52px, 7vw, 96px)",
            lineHeight:    0.95,
            letterSpacing: "-0.02em",
            color:         "var(--text-primary)",
          }}
        >
          Tech Stack.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ marginBottom: 8 }}
        >
          <span className="glow-dot" style={{ width: 14, height: 14 }} />
        </motion.div>
      </div>

      {/* 3 × 2 bordered grid */}
      <div
        style={{
          margin:              "0 48px 64px",
          border:              "1px solid #1a1a1a",
          display:             "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows:    "repeat(2, auto)",
        }}
      >
        {techGrid.map((cell, i) => {
          const col      = i % 3;
          const row      = Math.floor(i / 3);
          const isActive = activeCategory === cell.category;

          return (
            <motion.div
              key={cell.category}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
              onClick={() =>
                setActiveCategory(prev =>
                  prev === cell.category ? null : cell.category
                )
              }
              style={{
                padding:         "24px 24px 28px",
                borderRight:     col < 2 ? "1px solid #1a1a1a" : "none",
                borderBottom:    row < 1 ? "1px solid #1a1a1a" : "none",
                borderLeft:      isActive ? "2px solid var(--accent)" : "2px solid transparent",
                backgroundColor: isActive ? "rgba(0,180,255,0.05)" : "transparent",
                cursor:          "none",
                // Smooth bg + border transition on click
                transition:      "background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                boxShadow:       isActive ? "inset 0 0 40px rgba(0,180,255,0.04)" : "none",
                position:        "relative",
              }}
            >
              {/* Active corner accent pip */}
              {isActive && (
                <span
                  style={{
                    position:        "absolute",
                    top:             8,
                    right:           10,
                    width:           6,
                    height:          6,
                    borderRadius:    "50%",
                    backgroundColor: "var(--accent)",
                    boxShadow:       "0 0 8px rgba(0,180,255,0.7)",
                  }}
                />
              )}

              <p
                style={{
                  fontFamily:    "var(--font-mono)",
                  fontSize:      "0.6rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color:         isActive ? "var(--accent)" : "var(--text-muted)",
                  marginBottom:  "14px",
                  transition:    "color 0.25s ease",
                }}
              >
                {cell.category}
              </p>

              {/* Antigravity tag cloud — overflow visible so tags can escape */}
              <div
                className="flex flex-wrap gap-2"
                style={{ overflow: "visible", position: "relative" }}
              >
                {cell.items.map((item) => (
                  <AntitgravityTag
                    key={item}
                    label={item}
                    // Active cell → all tags get accent style
                    accent={isActive || cell.highlighted.includes(item)}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
