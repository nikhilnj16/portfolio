"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "YEARS CODING", value: "3+", accent: true },
  { label: "PROJECTS SHIPPED", value: "10+", accent: true },
  { label: "CORE LANGUAGES", value: "5", accent: true },
  { label: "CURRENTLY OPEN TO", value: "new roles", accent: true, isText: true },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      style={{ borderTop: "1px solid #1a1a1a", backgroundColor: "var(--bg-primary)" }}
    >
      {/* Section number */}
      <div
        className="flex items-center gap-4"
        style={{
          borderBottom: "1px solid #1a1a1a",
          padding: "16px 48px",
        }}
      >
        <span className="section-label">01</span>
        <div className="flex-1 h-px" style={{ backgroundColor: "#1a1a1a" }} />
      </div>

      <div
        className="grid"
        style={{
          gridTemplateColumns: "1fr auto",
          minHeight: "80vh",
        }}
      >
        {/* Left: Text content */}
        <div style={{ padding: "72px 48px", borderRight: "1px solid #1a1a1a" }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              fontSize: "clamp(52px, 7vw, 96px)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: "48px",
            }}
          >
            Get to<br />know me.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              maxWidth: "520px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <p style={{ color: "var(--text-secondary)", fontSize: "0.925rem", lineHeight: 1.75 }}>
              Hi, I&apos;m{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                Nikhil Janarthan Surendran
              </strong>{" "}
              — a software engineer focused on building full-stack web applications that are
              fast, clean, and functional.
            </p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.925rem", lineHeight: 1.75 }}>
              I work primarily with the{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>MERN stack</strong>
              , and I care deeply about the intersection of engineering and design — software
              that&apos;s both well-built and a pleasure to use.
            </p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.925rem", lineHeight: 1.75 }}>
              Currently studying at the{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                University of Michigan
              </strong>
              . Open to full-time roles, internships, and interesting projects.
            </p>
          </motion.div>
        </div>

        {/* Right: Stats panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.6 }}
          style={{
            width: "clamp(240px, 26vw, 340px)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                padding: "28px 32px",
                borderBottom: i < stats.length - 1 ? "1px solid #1a1a1a" : "none",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                }}
              >
                {stat.label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: stat.isText ? "1.4rem" : "2rem",
                  color: "var(--accent)",
                  letterSpacing: stat.isText ? "-0.01em" : "-0.03em",
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
