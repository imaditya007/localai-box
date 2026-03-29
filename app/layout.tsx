import type { Metadata } from "next";
import { DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LocalAI Box — Private AI Infrastructure for Indian Businesses",
  description:
    "Plug-and-play AI agent that runs entirely on your desk. Zero cloud. Zero data leakage. DPDP Act compliant. Starts at ₹1.50L.",
  openGraph: {
    title: "LocalAI Box — Private AI Infrastructure for Indian Businesses",
    description:
      "Plug-and-play AI agent that runs entirely on your desk. Zero cloud. Zero data leakage. DPDP Act compliant. Starts at ₹1.50L.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${spaceMono.variable}`}>
      <body className="font-[family-name:var(--font-dm-sans)] antialiased">
        {children}
      </body>
    </html>
  );
}
