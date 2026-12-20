import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arihant's Portfolio",
  description:
    "I build resilient systems, and believe consistency beats talent. 3.5+ years in production FinTech, Distributed Systems, Product Management, and Generative AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-[#121212] text-[#F5F5F7] font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
