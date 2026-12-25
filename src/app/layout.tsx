import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import ToasterProvider from "@/components/ui/common/ToastProvider";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KrishiHaat | Pre-order the harvest, straight from the farmer",
  description:
    "KrishiHaat connects verified farmer groups with city buyers. Pre-order mangoes, lychee, aromatic rice, honey and river fish before harvest and pay securely online.",
};

function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable}`}>
      <body>
        {children}
        <ToasterProvider />
      </body>
    </html>
  );
}

export default RootLayout;
