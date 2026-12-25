import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";

const outfit = Outfit({
  variable: "--font-outfix",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

import "./globals.css";
import Footer from "@/components/layout/footer/Footer";
import ToasterProvider from "@/components/ui/common/ToastProvider";

export const metadata: Metadata = {
  title: "Next.js Start | Start Modern Web Development",
  description:
    "A practice project to explore and master Next.js features including routing, API handling, and modern React patterns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        <main className="min-h-[60vh] bg-white dark:bg-base-300">
          {children}
        </main>
        <Footer />
        <ToasterProvider />
      </body>
    </html>
  );
}
