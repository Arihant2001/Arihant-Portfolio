import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arihant Jain — SDE2 @ Deutsche Bank | Product & Distributed Systems",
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
      </body>
    </html>
  );
}
