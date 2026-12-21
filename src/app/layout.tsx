import type { Metadata } from "next";
import { MotionProvider } from "../motion/MotionProvider";
import Footer from "../components/layout/Footer";
import { SITE_CONFIG } from "../data/site-config";
import "./globals.css";
import { Inter } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Portfolio | 3inity Group Inc",
  description:
    "Restored homes for sale and rentals across West Hartford, CT and Charlotte, NC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable}`}>
        <MotionProvider>
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
