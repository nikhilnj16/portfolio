"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "HOME", href: "#" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#tech" },
  { label: "PROJECTS", href: "#work" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("HOME");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = [
        { id: "contact", label: "CONTACT" },
        { id: "work", label: "PROJECTS" },
        { id: "tech", label: "SKILLS" },
        { id: "about", label: "ABOUT" },
      ];
      let found = "HOME";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          found = s.label;
          break;
        }
      }
      setActive(found);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backdropFilter: scrolled ? "blur(16px)" : "none",
          backgroundColor: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
          borderBottom: scrolled ? "1px solid #1a1a1a" : "1px solid transparent",
          transition: "all 0.3s ease",
        }}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{ padding: "18px 40px", maxWidth: "100%" }}
        >
          {/* Logo */}
          <a href="#" className="flex items-end gap-0.5 group" aria-label="NJS home">
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.35rem",
                fontWeight: 800,
                letterSpacing: "-0.01em",
                color: "var(--text-primary)",
                lineHeight: 1,
              }}
            >
              NJS
            </span>
            <span
              style={{
                color: "var(--accent)",
                fontFamily: "var(--font-display)",
                fontSize: "1.35rem",
                fontWeight: 800,
                lineHeight: 1,
              }}
            >
              .
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="button"
                className="text-xs font-medium tracking-widest transition-colors duration-200"
                style={{
                  color: active === link.label ? "var(--text-primary)" : "var(--text-secondary)",
                  fontFamily: "var(--font-sans)",
                  letterSpacing: "0.1em",
                  cursor: "none",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                backgroundColor: "var(--text-primary)",
                transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                backgroundColor: "var(--text-primary)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                backgroundColor: "var(--text-primary)",
                transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
              }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-10"
            style={{ backgroundColor: "rgba(8,8,8,0.98)" }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                data-cursor="button"
                className="text-5xl font-bold tracking-tight transition-colors"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--text-primary)",
                  cursor: "none",
                }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
