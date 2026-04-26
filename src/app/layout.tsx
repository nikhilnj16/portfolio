import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Janarthan Surendran — Software Developer",
  description:
    "Software Developer specializing in full-stack engineering, AI/ML systems, and cloud infrastructure. Available for hire.",
  keywords: [
    "Nikhil Janarthan Surendran",
    "Software Developer",
    "Full Stack Engineer",
    "AI ML Engineer",
    "React",
    "Next.js",
    "Python",
    "FastAPI",
  ],
  authors: [{ name: "Nikhil Janarthan Surendran" }],
  openGraph: {
    title: "Nikhil Janarthan Surendran — Software Developer",
    description:
      "Software Developer specializing in full-stack engineering, AI/ML systems, and cloud infrastructure.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
