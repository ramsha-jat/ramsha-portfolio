import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ramsha Jat | AI Engineer",
  description:
    "AI Engineer with 2+ years building production-ready LLM systems, NLP pipelines, and intelligent automation platforms. Based in Karachi, Pakistan.",
  keywords: [
    "AI Engineer",
    "LLM",
    "Machine Learning",
    "NLP",
    "Deep Learning",
    "Karachi",
    "Pakistan",
    "Ramsha Jat",
  ],
  authors: [{ name: "Ramsha Jat" }],
  icons: {
    icon: [{ url: "/logo.jpg", type: "image/jpeg" }],
    apple: "/logo.jpg",
  },
  openGraph: {
    title: "Ramsha Jat | AI Engineer",
    description:
      "Building production-ready AI systems that solve real-world problems.",
    url: "https://ramshajat.vercel.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramsha Jat | AI Engineer",
    description: "AI Engineer | LLM Systems Builder | NLP Researcher",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body style={{ fontFamily: "var(--font-space, 'Space Grotesk', sans-serif)" }}>
        {children}
      </body>
    </html>
  );
}