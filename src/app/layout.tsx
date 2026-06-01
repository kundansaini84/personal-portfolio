import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Kundan Saini | AI Generalist & Full Stack Developer",
  description:
    "I build modern AI-powered websites, automation systems, SaaS products, and scalable digital experiences.",
  keywords: [
    "Kundan Saini",
    "AI Generalist",
    "Full Stack Developer",
    "Next.js Developer",
    "Firebase Developer",
    "SaaS Development",
    "AI Automation",
    "Web Developer India",
  ],
  authors: [{ name: "Kundan Saini" }],
  creator: "Kundan Saini",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kundansaini.dev",
    siteName: "Kundan Saini Portfolio",
    title: "Kundan Saini | AI Generalist & Full Stack Developer",
    description:
      "I build modern AI-powered websites, automation systems, SaaS products, and scalable digital experiences.",
    images: [
      {
        url: "/profile.png",
        width: 800,
        height: 600,
        alt: "Kundan Saini",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kundan Saini | AI Generalist & Full Stack Developer",
    description:
      "I build modern AI-powered websites, automation systems, SaaS products, and scalable digital experiences.",
    images: ["/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased bg-[#050505] text-white selection:bg-blue-500/30`}>
        <div className="fixed inset-0 z-[-1] bg-[#050505]">
          <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
