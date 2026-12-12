import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GOKULAM FINSERVE | Grow Your Wealth With Purpose. Protect It For Generations.",
  description:
    "13 financial solutions across Wealth, Fixed Income, Protection and Lending: mutual funds, SIF, AIF, PMS, bonds, NCDs, corporate FDs, LIC, life, health and general insurance, home and personal loans.",
};

export const viewport: Viewport = {
  themeColor: "#4A0E1F",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-ivory font-sans text-espresso antialiased">{children}</body>
    </html>
  );
}
