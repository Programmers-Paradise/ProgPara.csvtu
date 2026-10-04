import type { Metadata } from "next";
import { Orbitron, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ProgPara Technical Society — CSVTU UTD | Programming & Engineering Society",
  description:
    "ProgPara Technical Society (PPTS). The official programming, technology, and engineering society of CSVTU University Teaching Department.",
  icons: {
    icon: "/ppts.png",
    shortcut: "/ppts.png",
    apple: "/ppts.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${orbitron.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}>
      <head>
        <link rel="icon" href="/ppts.png" type="image/png" sizes="any" />
        <link rel="apple-touch-icon" href="/ppts.png" />
      </head>
      <body className="antialiased bg-[#0A0A0F] text-[#F5F3FF] selection:bg-[#A78BFA]/30">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}