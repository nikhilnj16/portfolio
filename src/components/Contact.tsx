"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MailIcon, GithubIcon, LinkedinIcon, SendIcon } from "./Icons";

const socials = [
  {
    Icon:  GithubIcon,
    label: "GitHub",
    value: "@nikhilnj16",
    href:  "https://github.com/nikhilnj16",
  },
  {
    Icon:  LinkedinIcon,
    label: "LinkedIn",
    value: "nikhil-janarthan-s",
    href:  "https://www.linkedin.com/in/nikhil-janarthan-s/",
  },
  {
    Icon:  MailIcon,
    label: "Email",
    value: "nikiljana123@gmail.com",
    href:  "mailto:nikiljana123@gmail.com",
  },
];

/* ─── Shared input style helper ─────────────────────────────────────────── */
const inputBase: React.CSSProperties = {
  width:           "100%",
  padding:         "12px 16px",
  background:      "#0d0d0d",
  border:          "1px solid #1e1e1e",
  borderRadius:    "4px",
  color:           "#f0f0f0",
  fontSize:        "0.875rem",
  fontFamily:      "var(--font-sans)",
  outline:         "none",
  transition:      "border-color 0.2s ease, box-shadow 0.2s ease",
  resize:          "none" as const,
};

const labelStyle: React.CSSProperties = {
  display:       "block",
  fontFamily:    "var(--font-mono)",
  fontSize:      "0.6rem",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color:         "#3a3a3a",
  marginBottom:  "8px",
};

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent,      setSent]      = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message } = formState;
    const subject = `Portfolio Contact from ${name}`;
    const body    = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:nikiljana123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const focusInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,180,255,0.5)";
    e.currentTarget.style.boxShadow   = "0 0 0 3px rgba(0,180,255,0.06)";
  };
  const blurInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "#1e1e1e";
    e.currentTarget.style.boxShadow   = "none";
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{ borderTop: "1px solid #1a1a1a", backgroundColor: "var(--bg-primary)" }}
    >
      {/* Section label row */}
      <div
        className="flex items-center gap-4"
        style={{ borderBottom: "1px solid #1a1a1a", padding: "16px 48px" }}
      >
        <span className="section-label">04</span>
        <div className="flex-1 h-px" style={{ backgroundColor: "#1a1a1a" }} />
      </div>

      {/* Heading */}
      <div style={{ padding: "64px 48px 56px" }}>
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
            marginBottom:  "16px",
          }}
        >
          Let&apos;s work<br />
          <span style={{ color: "var(--accent)" }}>together.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
          style={{
            color:     "#666",
            fontSize:  "0.9rem",
            maxWidth:  "420px",
            lineHeight: 1.7,
          }}
        >
          I&apos;m actively looking for full-time opportunities. Whether you have a
          project in mind or just want to connect, feel free to reach out.
        </motion.p>
      </div>

      {/* Body: socials left | form right */}
      <div
        style={{
          display:             "grid",
          gridTemplateColumns: "1fr 1.6fr",
          borderTop:           "1px solid #1a1a1a",
        }}
      >
        {/* ── Left: social links ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{ borderRight: "1px solid #1a1a1a" }}
        >
          {socials.map(({ Icon, label, value, href }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              data-cursor="button"
              style={{
                display:         "flex",
                alignItems:      "center",
                gap:             "16px",
                padding:         "24px 48px",
                borderBottom:    i < socials.length - 1 ? "1px solid #1a1a1a" : "none",
                textDecoration:  "none",
                transition:      "background-color 0.2s ease",
                cursor:          "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,180,255,0.03)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              }}
            >
              {/* Icon circle */}
              <div
                style={{
                  width:           "36px",
                  height:          "36px",
                  border:          "1px solid #1e1e1e",
                  borderRadius:    "4px",
                  display:         "flex",
                  alignItems:      "center",
                  justifyContent:  "center",
                  flexShrink:      0,
                  color:           "var(--accent)",
                  backgroundColor: "rgba(0,180,255,0.06)",
                }}
              >
                <Icon size={15} />
              </div>

              <div>
                <p
                  style={{
                    fontFamily:    "var(--font-mono)",
                    fontSize:      "0.58rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color:         "#3a3a3a",
                    marginBottom:  "3px",
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize:   "0.875rem",
                    color:      "#e0e0e0",
                    fontWeight: 500,
                  }}
                >
                  {value}
                </p>
              </div>

              {/* Arrow hint */}
              <span
                style={{
                  marginLeft: "auto",
                  fontSize:   "0.75rem",
                  color:      "#2a2a2a",
                  transition: "color 0.2s",
                }}
              >
                ↗
              </span>
            </a>
          ))}
        </motion.div>

        {/* ── Right: form ── */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ padding: "40px 48px", display: "flex", flexDirection: "column", gap: "20px" }}
        >
          {/* Name + Email row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label htmlFor="contact-name" style={labelStyle}>Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="John Doe"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                style={inputBase}
                onFocus={focusInput}
                onBlur={blurInput}
              />
            </div>
            <div>
              <label htmlFor="contact-email" style={labelStyle}>Email Address</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="john@example.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                style={inputBase}
                onFocus={focusInput}
                onBlur={blurInput}
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="contact-message" style={labelStyle}>Message</label>
            <textarea
              id="contact-message"
              required
              rows={6}
              placeholder="Tell me about your project or opportunity..."
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              style={{ ...inputBase, resize: "none" }}
              onFocus={focusInput}
              onBlur={blurInput}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            data-cursor="button"
            style={{
              display:         "flex",
              alignItems:      "center",
              justifyContent:  "center",
              gap:             "8px",
              width:           "100%",
              padding:         "14px 24px",
              borderRadius:    "4px",
              border:          "none",
              backgroundColor: sent ? "#22c55e" : "var(--accent)",
              color:           "#000",
              fontSize:        "0.875rem",
              fontWeight:      700,
              fontFamily:      "var(--font-sans)",
              letterSpacing:   "0.02em",
              cursor:          "none",
              transition:      "background-color 0.3s ease, transform 0.15s ease",
            }}
            onMouseEnter={(e) => {
              if (!sent) (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            {sent ? (
              "✓ Message Sent!"
            ) : (
              <>
                <SendIcon size={14} />
                Send Message
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
