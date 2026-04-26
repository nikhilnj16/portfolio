"use client";

import { motion } from "framer-motion";

const marqueeItems = [
  "NODE.JS", "NEXT.JS", "MONGODB", "EXPRESS", "TAILWIND",
  "POSTGRESQL", "DOCKER", "GRAPHQL", "REACT", "TYPESCRIPT",
  "NODE.JS", "NEXT.JS", "MONGODB", "EXPRESS", "TAILWIND",
  "POSTGRESQL", "DOCKER", "GRAPHQL", "REACT", "TYPESCRIPT",
];

export default function Hero() {
  return (
    <section
      className="relative flex flex-col"
      style={{ minHeight: "100svh", backgroundColor: "var(--bg-primary)" }}
    >
      {/* Main content area */}
      <div
        className="flex-1 grid"
        style={{
          gridTemplateColumns: "1fr auto",
          gap: 0,
          paddingTop: "72px",
        }}
      >
        {/* Left: Big type + lower content */}
        <div className="flex flex-col justify-between" style={{ padding: "48px 48px 0 48px" }}>
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 w-fit"
            style={{
              border: "1px solid #2a2a2a",
              padding: "4px 12px 4px 8px",
              borderRadius: "3px",
            }}
          >
            <span className="glow-dot" style={{ width: 6, height: 6 }} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
              }}
            >
              AVAILABLE FOR HIRE
            </span>
          </motion.div>

          {/* Massive headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                fontSize: "clamp(72px, 12vw, 170px)",
                textTransform: "none",
              }}
            >
              <span style={{ color: "var(--text-primary)", display: "block" }}>Software</span>
              <span
                style={{
                  color: "#2d2d2d",
                  display: "block",
                  fontStyle: "italic",
                }}
              >
                engineer
              </span>
              <span style={{ color: "var(--text-primary)", display: "block" }}>building</span>
              <span style={{ color: "var(--accent)", display: "block" }}>for the</span>
              <span style={{ color: "var(--accent)", display: "block" }}>web.</span>
            </h1>
          </motion.div>

          {/* Description + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col gap-6"
            style={{ paddingBottom: "48px", maxWidth: "360px" }}
          >
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.875rem",
                lineHeight: 1.7,
              }}
            >
              I craft fast, elegant applications with modern technologies.
              Clean code. Intuitive design. Things that ship.
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <a
                href="#work"
                data-cursor="button"
                className="flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:opacity-80"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "#000",
                  padding: "10px 22px",
                  borderRadius: "4px",
                  fontFamily: "var(--font-sans)",
                  cursor: "none",
                }}
              >
                View Projects
              </a>
              <a
                href="#contact"
                data-cursor="button"
                className="flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:border-white"
                style={{
                  border: "1px solid #2a2a2a",
                  color: "var(--text-primary)",
                  padding: "10px 22px",
                  borderRadius: "4px",
                  backgroundColor: "transparent",
                  cursor: "none",
                }}
              >
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="text-sm transition-colors hover:text-white"
                style={{
                  color: "var(--text-secondary)",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  cursor: "none",
                }}
              >
                Resume{" "}
                <span style={{ fontSize: "0.7rem", opacity: 0.6 }}>↗</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Geometric shapes + photo card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="hidden lg:flex flex-col items-stretch relative"
          style={{ width: "clamp(280px, 30vw, 420px)" }}
        >
          {/* Top geometric box outline */}
          <div
            className="flex-1 relative"
            style={{
              border: "1px solid #1a1a1a",
              borderBottom: "none",
            }}
          >
            {/* Triangle outline in center */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 300 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity: 0.25 }}
            >
              <polygon
                points="150,20 280,250 20,250"
                stroke="#444"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>

          {/* Photo placeholder card */}
          <div
            style={{
              background: "#0d0d0d",
              border: "1px solid #1a1a1a",
              position: "relative",
              height: "clamp(200px, 25vw, 320px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              padding: "24px",
            }}
          >
            {/* Glow dot top center */}
            <div
              className="absolute"
              style={{ top: 16, left: "50%", transform: "translateX(-50%)" }}
            >
              <span className="glow-dot" />
            </div>

            {/* Person icon */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ marginBottom: 10, opacity: 0.3 }}
            >
              <circle cx="12" cy="8" r="4" stroke="#888" strokeWidth="1.5" />
              <path
                d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
                stroke="#888"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                color: "var(--text-muted)",
                textTransform: "uppercase",
              }}
            >
              ADD YOUR PHOTO
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom marquee ticker */}
      <div
        className="overflow-hidden"
        style={{
          borderTop: "1px solid #1a1a1a",
          padding: "14px 0",
        }}
      >
        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {marqueeItems.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-6 flex-shrink-0"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                color: "var(--text-muted)",
              }}
            >
              {item}
              <span style={{ color: "#2a2a2a", fontSize: "0.5rem" }}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
