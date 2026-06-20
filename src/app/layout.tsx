import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IndianBrand.in — Discover India. Buy India. Grow India.",
  description:
    "India's largest marketplace dedicated to promoting Indian brands, manufacturers, startups, artisans, D2C brands, MSMEs and Made-in-India products.",
  keywords: "Indian brands, Made in India, D2C brands, Indian manufacturers, MSME, artisans",
  openGraph: {
    title: "IndianBrand.in",
    description: "Discover India. Buy India. Grow India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
