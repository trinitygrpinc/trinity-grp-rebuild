import type { Metadata } from "next";
import { MotionProvider } from "../motion/MotionProvider";
import { SITE_CONFIG } from "../data/site-config";
import "../styles/tokens.css";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
