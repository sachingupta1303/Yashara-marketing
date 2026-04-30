import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yashara Marketing - Premium Wholesale Rice in Sri Lanka",
  description: "Over 30 years of experience in wholesale rice trading, trusted for quality, authenticity, and consistency. Sole Authorized Importer of Zaara Indian Premium Long Grain Basmati Rice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-brand-cream text-brand-black flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
