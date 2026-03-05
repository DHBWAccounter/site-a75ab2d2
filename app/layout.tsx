import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tony's Mac Repair Store | Fast, Reliable Apple Device Repairs",
  description:
    "Expert Mac repairs with same-day service available. Screen replacements, battery upgrades, data recovery, and more. Trusted by over 5,000 customers.",
  keywords: [
    "Mac repair",
    "Apple repair",
    "MacBook screen replacement",
    "Mac battery replacement",
    "data recovery",
    "SSD upgrade",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-slate-50 font-body text-slate-800 antialiased">
        {children}
      </body>
    </html>
  );
}
