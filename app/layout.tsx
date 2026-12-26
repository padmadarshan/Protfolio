import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({ src: "../public/fonts/space-grotesk.woff2", variable: "--font-space-grotesk", display: "swap" });

const manrope = localFont({ src: "../public/fonts/manrope.woff2", variable: "--font-manrope", display: "swap" });

const jetbrainsMono = localFont({ src: "../public/fonts/jetbrains-mono.woff2", variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://padma-darshan-protfolio.vercel.app"),
  alternates: { canonical: "/" },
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
    url: "https://padma-darshan-protfolio.vercel.app/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Padma Darshan V, Software Developer. From algorithms to applications." }],
    title: "Padma Darshan V | Software Developer",
    description:
      "Explore Padma Darshan V's software engineering projects, technical skills, certifications and creative work.",
    type: "website",
    locale: "en_IN",
    siteName: "Padma Darshan V — Portfolio",
  },
  twitter: {
    images: ["/og-image.png"],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Person", name: "Padma Darshan V",
          url: "https://padma-darshan-protfolio.vercel.app", jobTitle: "Software Developer",
          email: "padmadarshanv46@gmail.com",
          sameAs: ["https://github.com/padmadarshan", "https://www.linkedin.com/in/padma-darshan-v-a4594733a", "https://leetcode.com/u/padmadarshan/"]
        }) }} />
        {children}
      </body>
    </html>
  );
}
