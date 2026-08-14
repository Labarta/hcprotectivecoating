import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "H&C Protective Coating | Industrial Coating & Sandblasting",
  description:
    "H&C Protective Coating - Professional industrial coating, sandblasting, and protective services. Serving Puerto Rico and the US with NACE-certified expertise.",
  keywords: [
    "industrial coating",
    "sandblasting",
    "protective coating",
    "tank coating",
    "bridge coating",
    "Puerto Rico",
    "NACE inspector",
    "industrial painting",
  ],
  openGraph: {
    title: "H&C Protective Coating",
    description: "Professional industrial coating & sandblasting services",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f4f6f9]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
