"use client";

import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop:       "1px solid #1a1a1a",
        backgroundColor: "var(--bg-primary)",
        padding:         "24px 48px",
      }}
    >
      <div
        style={{
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          flexWrap:       "wrap",
          gap:            "16px",
        }}
      >
        {/* Logo — matches Navbar */}
        <a
          href="#"
          style={{
            display:        "flex",
            alignItems:     "flex-end",
            gap:            0,
            textDecoration: "none",
          }}
          aria-label="NJS home"
        >
          <span
            style={{
              fontFamily:    "var(--font-display)",
              fontSize:      "1.1rem",
              fontWeight:    800,
              letterSpacing: "-0.01em",
              color:         "#f0f0f0",
              lineHeight:    1,
            }}
          >
            NJS
          </span>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize:   "1.1rem",
              fontWeight: 800,
              color:      "var(--accent)",
              lineHeight: 1,
            }}
          >
            .
          </span>
        </a>

        {/* Center */}
        <p
          style={{
            fontFamily:    "var(--font-mono)",
            fontSize:      "0.62rem",
            letterSpacing: "0.12em",
            color:         "#2e2e2e",
            textTransform: "uppercase",
          }}
        >
          Built with Next.js · Deployed on Vercel
        </p>

        {/* Right: socials */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {[
            { href: "https://github.com/nikhilnj16",                     Icon: GithubIcon,   label: "GitHub"   },
            { href: "https://www.linkedin.com/in/nikhil-janarthan-s/",   Icon: LinkedinIcon, label: "LinkedIn" },
            { href: "mailto:nikiljana123@gmail.com",                     Icon: MailIcon,     label: "Email"    },
          ].map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              aria-label={label}
              data-cursor="button"
              style={{
                color:      "#2e2e2e",
                transition: "color 0.2s ease",
                cursor:     "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#2e2e2e";
              }}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <p
        style={{
          fontFamily:    "var(--font-mono)",
          fontSize:      "0.58rem",
          letterSpacing: "0.12em",
          color:         "#222",
          textTransform: "uppercase",
          textAlign:     "center",
          marginTop:     "20px",
        }}
      >
        © {new Date().getFullYear()} Nikhil Janarthan Surendran
      </p>
    </footer>
  );
}
