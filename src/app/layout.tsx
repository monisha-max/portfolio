import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Monisha Kollipara | Building production AI. Researching how it fails.",
  description:
    "Applied ML researcher focused on LLM evaluation and reliable agentic systems. Lead AI Engineer at HigherSelf. Incoming at Salesforce.",
  openGraph: {
    title: "Monisha Kollipara | AI Engineer & Researcher",
    description:
      "Building production AI. Researching how it fails. Incoming at Salesforce.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
