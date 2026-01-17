import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/**
 * Geist Sans font configuration
 * @type {import('next/font/google').NextFont}
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/**
 * Geist Mono font configuration
 * @type {import('next/font/google').NextFont}
 */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Root layout metadata
 * Generic metadata for parked domains
 * @type {Metadata}
 */
export const metadata: Metadata = {
  title: "Domain Parking - Welcome",
  description: "This domain is parked and currently not in active use. A place to park domains for future purposes.",
  keywords: ["domain parking", "parked domain"],
  authors: [{ name: "Domain Parking" }],
  openGraph: {
    title: "Domain Parking - Welcome",
    description: "This domain is parked and currently not in active use.",
    type: "website",
  },
};

/**
 * Root layout component that wraps all pages
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render
 * @returns {JSX.Element} Root layout JSX
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
