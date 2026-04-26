"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    number:      "01",
    name:        "Nuro AI — Chat Application",
    description: "Intelligent chatbot with streaming AI responses and conversation history. Powered by Gemini API.",
    tags:        ["React", "Gemini AI", "Tailwind CSS"],
    links:       { demo: "https://github.com/nikhilnj16", source: "https://github.com/nikhilnj16" },
    featured:    false,
  },
  {
    number:      "02",
    name:        "PayPath — Fee Management System",
    description: "Web-based student fee management for institutes — registration, payment tracking, receipts.",
    tags:        ["Next.js", "TypeScript", "MongoDB", "Node.js"],
    links:       { demo: "https://github.com/nikhilnj16", source: "https://github.com/nikhilnj16" },
    featured:    false,
  },
  {
    number:      "03",
    name:        "FoodHub — E-Commerce Platform",
    description: "Full food ordering app design in Figma — intuitive navigation, visually refined interfaces.",
    tags:        ["Figma", "Prototyping", "UI/UX"],
    links:       { demo: "https://github.com/nikhilnj16", source: "https://github.com/nikhilnj16" },
    demoLabel:   "Prototype",
    sourceLabel: "Case Study",
    featured:    true,
  },
  {
    number:      "04",
    name:        "myTodo — Task Manager",
    description: "MERN stack task app with full auth, CRUD operations, and a clean responsive interface.",
    tags:        ["React", "Node.js", "Express", "MongoDB"],
    links:       { demo: "https://github.com/nikhilnj16", source: "https://github.com/nikhilnj16" },
    featured:    false,
  },
];

/* ─── Individual project row with 3-D tilt ─────────────────────────────── */

interface RowProps {
  project:    typeof projects[0];
  index:      number;
  inView:     boolean;
  isActive:   boolean;
  onActivate: () => void;
}

function ProjectRow({ project, index, inView, isActive, onActivate }: RowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const row = rowRef.current;
    if (!row) return;

    const rect = row.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;

    // Normalised -1 → +1
    const nx = (e.clientX - cx) / (rect.width  / 2);
    const ny = (e.clientY - cy) / (rect.height / 2);

    const rotX = -ny * 4;   // tilt up-down (max ±4°)
    const rotY =  nx * 7;   // tilt left-right (max ±7°)

    row.style.transform  = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.012,1.012,1.012)`;
    row.style.transition = "transform 0.08s linear";
  };

  const handleMouseLeave = () => {
    const row = rowRef.current;
    if (!row) return;
    row.style.transform  = "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    // Springy return: cubic-bezier overshoot
    row.style.transition = "transform 0.65s cubic-bezier(0.34,1.56,0.64,1)";
  };

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.1, duration: 0.55 }}
      data-cursor="project"
      onClick={onActivate}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        borderBottom:        "1px solid #1a1a1a",
        padding:             "32px 48px",
        display:             "grid",
        gridTemplateColumns: "64px 1fr auto",
        gap:                 "24px",
        alignItems:          "start",
        // Click-based highlight — smooth transition
        backgroundColor:     isActive ? "rgba(0,180,255,0.05)" : "transparent",
        borderLeft:          isActive ? "2px solid var(--accent)" : "2px solid transparent",
        boxShadow:           isActive ? "inset 0 0 60px rgba(0,180,255,0.04)" : "none",
        transition:          "background-color 0.25s ease, border-left-color 0.25s ease, box-shadow 0.25s ease",
        willChange:          "transform",
        transformStyle:      "preserve-3d",
        cursor:              "none",
      }}
    >
      {/* Number */}
      <span
        style={{
          fontFamily:    "var(--font-mono)",
          fontSize:      "0.7rem",
          color:         "var(--text-muted)",
          paddingTop:    "4px",
          letterSpacing: "0.1em",
          display:       "flex",
          alignItems:    "center",
          gap:           "6px",
        }}
      >
        {project.number}
        <span style={{ color: "#2a2a2a", fontSize: "0.55rem" }}>→</span>
      </span>

      {/* Main content */}
      <div>
        <h3
          style={{
            fontFamily:    "var(--font-sans)",
            fontWeight:    600,
            fontSize:      "1.0rem",
            color:         isActive ? "var(--accent)" : "var(--text-primary)",
            marginBottom:  "6px",
            letterSpacing: "-0.01em",
            display:       "flex",
            alignItems:    "center",
            gap:           "8px",
            transition:    "color 0.25s ease",
          }}
        >
          {project.name}
          {isActive && <span className="glow-dot" style={{ width: 8, height: 8 }} />}
        </h3>

        <p
          style={{
            color:        "var(--text-secondary)",
            fontSize:     "0.825rem",
            lineHeight:   1.6,
            marginBottom: "14px",
            maxWidth:     "560px",
          }}
        >
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div
        style={{
          display:       "flex",
          flexDirection: "column",
          gap:           "6px",
          alignItems:    "flex-end",
          paddingTop:    "2px",
        }}
      >
        {[
          { href: project.links.demo,   label: project.demoLabel   ?? "Live Demo" },
          { href: project.links.source, label: project.sourceLabel ?? "Source"    },
        ].map(({ href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="button"
            style={{
              fontFamily:    "var(--font-mono)",
              fontSize:      "0.65rem",
              color:         "var(--text-muted)",
              letterSpacing: "0.05em",
              textDecoration:"none",
              display:       "flex",
              alignItems:    "center",
              gap:           "3px",
              transition:    "color 0.2s",
              whiteSpace:    "nowrap",
              cursor:        "none",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
          >
            {label} <span style={{ opacity: 0.5 }}>↗</span>
          </a>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Section ────────────────────────────────────────────────────────────── */

export default function Work() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  // null = nothing selected; clicking active row again deselects
  const [activeProject, setActiveProject] = useState<string | null>("03");

  return (
    <section
      id="work"
      ref={ref}
      style={{ borderTop: "1px solid #1a1a1a", backgroundColor: "var(--bg-primary)" }}
    >
      {/* Heading */}
      <div style={{ padding: "72px 48px 48px" }}>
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
            marginBottom:  "12px",
          }}
        >
          Selected work.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
          style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}
        >
          A few things I&apos;ve built that I&apos;m proud of.
        </motion.p>
      </div>

      {/* List */}
      <div style={{ borderTop: "1px solid #1a1a1a" }}>
        {projects.map((project, i) => (
          <ProjectRow
            key={project.number}
            project={project}
            index={i}
            inView={inView}
            isActive={activeProject === project.number}
            onActivate={() =>
              setActiveProject(prev =>
                prev === project.number ? null : project.number
              )
            }
          />
        ))}
      </div>

      <div style={{ height: "80px" }} />
    </section>
  );
}
