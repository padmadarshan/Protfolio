import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Padma Darshan V | Software Developer",
  description:
    "Explore Padma Darshan V's software engineering projects, technical skills, certifications and creative work.",
  keywords: [
    "Padma Darshan V",
    "Darshan",
    "Software Developer",
    "REVA University",
    "Bengaluru",
    "Next.js",
    "React",
    "TypeScript",
    "BusMind",
    "Computer Science Engineering",
  ],
  authors: [{ name: "Padma Darshan V" }],
  openGraph: {
    title: "Padma Darshan V | Software Developer",
    description:
      "Explore Padma Darshan V's software engineering projects, technical skills, certifications and creative work.",
    type: "website",
    locale: "en_IN",
    siteName: "Padma Darshan V — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Padma Darshan V | Software Developer",
    description:
      "Software engineering projects, technical skills, certifications and creative work by Padma Darshan V.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F7F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-ivory text-navy antialiased selection:bg-lavender selection:text-navy">
        {children}
      </body>
    </html>
  );
}
