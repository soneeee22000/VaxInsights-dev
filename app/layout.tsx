import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "VaxInsight | Real-World Evidence Platform for Vaccines",
  description:
    "AI-powered platform that transforms fragmented healthcare data into regulatory-ready vaccine evidence in days, not months.",
  keywords: [
    "vaccine",
    "real-world evidence",
    "RWE",
    "pharmacovigilance",
    "FDA",
    "healthcare analytics",
    "epidemiology",
  ],
  authors: [{ name: "VaxInsight Inc." }],
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "VaxInsight | Real-World Evidence Platform",
    description:
      "Transform fragmented healthcare data into regulatory-ready vaccine evidence in days, not months.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${dmSans.variable} ${jetbrainsMono.variable} antialiased bg-slate-950 text-slate-50`}
      >
        {children}
      </body>
    </html>
  );
}
