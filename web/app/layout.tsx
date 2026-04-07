import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Root Yoga — A Sacred Space for Practice",
  description:
    "Premium yoga lessons by subscription. Ground your practice with curated flows, recipes, and community.",
  openGraph: {
    title: "Root Yoga",
    description: "A Sacred Space for Practice",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${notoSerif.variable} ${manrope.variable}`}
    >
      <body className="bg-surface text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
