import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { personSchema, websiteSchema, projectsSchema } from "@/lib/jsonld";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://joseph-portfolio.netlify.app"),
  referrer: 'origin-when-cross-origin',

  title: {
    default: "Ssebadduka Joseph | Full-Stack Developer — React, Node.js, Next.js",
    template: "%s | Ssebadduka Joseph",
  },
  description:
    "Portfolio of Ssebadduka Joseph — Full-Stack and Mobile Developer with 3+ years building web and mobile applications. Expert in React, Next.js, Node.js, TypeScript, and MERN/MEVN stacks.",

  keywords: [
    "Ssebadduka Joseph",
    "Ssebadduka Joseph Portfolio",
    "Joseph Ssebadduka",
    "Full Stack Developer",
    "Full Stack Developer Portfolio",
    "Mobile Developer",
    "JavaScript Engineer",
    "JavaScript Developer",
    "React Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "MERN Stack Developer",
    "MEVN Stack Developer",
    "Vue.js Developer",
    "Web and Mobile Developer",
    "Developer Portfolio",
    "Web Application Portfolio",
    "Software Engineer Portfolio",
  ],

  authors: [{ name: "Ssebadduka Joseph", url: "https://joseph-portfolio.netlify.app" }],
  creator: "Ssebadduka Joseph",
  publisher: "Ssebadduka Joseph",

  applicationName: "Ssebadduka Joseph Portfolio",
  category: "technology",
  classification: "Software Engineer Portfolio",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph ────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    title: "Ssebadduka Joseph | Full-Stack Developer Portfolio",
    description:
      "Full-Stack and Mobile Developer with 3+ years of experience. React, Next.js, Node.js, TypeScript. Building web and mobile applications with MERN and MEVN stacks.",
    url: "https://joseph-portfolio.netlify.app",
    siteName: "Ssebadduka Joseph Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/portfolio_hero_section.png",
        width: 1200,
        height: 630,
        alt: "Ssebadduka Joseph — Full-Stack Developer Portfolio Preview",
        type: "image/png",
      },
    ],
  },

  // ── Twitter Card ──────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "Ssebadduka Joseph | Full-Stack Developer — React, Node.js, Next.js",
    description:
      "Full-Stack and Mobile Developer specializing in scalable web and mobile applications with MERN/MEVN stacks.",
    images: [
      {
        url: "/portfolio_hero_section.png",
        alt: "Ssebadduka Joseph Portfolio Preview",
      },
    ],
  },

  // ── Icons ─────────────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/manifest.json",

  other: {
    "theme-color": "#0f172a",
    "color-scheme": "dark",
    "msapplication-TileColor": "#0f172a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* ── Theme color (Chrome/Android) ── */}
        <meta name="theme-color" content="#0f172a" />
        <meta name="color-scheme" content="dark" />

        {/* ── JSON-LD: Person Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        {/* ── JSON-LD: WebSite Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* ── JSON-LD: Projects ItemList Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
