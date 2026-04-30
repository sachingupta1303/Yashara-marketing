import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yashara Marketing | Premium Rice Wholesale & Importers Sri Lanka",
  description: "Official Sole Authorized Importer of Zaara Indian Premium Long Grain Basmati. Over 30 years of excellence in wholesale rice trading, supply, and distribution in Sri Lanka.",
  keywords: ["Yashara Marketing", "Zaara Rice Sri Lanka", "Wholesale Rice Colombo", "Basmati Rice Importers", "Premium Rice Trading", "Zaara Basmati", "Rice Supply Sri Lanka"],
  authors: [{ name: "Yashara Marketing" }],
  openGraph: {
    title: "Yashara Marketing | Premium Rice Wholesale",
    description: "Official Sole Authorized Importer of Zaara Indian Premium Long Grain Basmati. 30+ years of trusted rice supply across Sri Lanka.",
    url: "https://yasharamarketing.com",
    siteName: "Yashara Marketing",
    images: [
      {
        url: "/images/zaara-biryani-rice.png",
        width: 1200,
        height: 630,
        alt: "Zaara Premium Basmati Rice",
      },
    ],
    locale: "en_LK",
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
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-brand-white text-brand-black flex flex-col font-sans selection:bg-brand-gold/30 selection:text-brand-green-dark">
        {children}
      </body>
    </html>
  );
}
