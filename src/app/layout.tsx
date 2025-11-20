import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SparkCanvas – Professional Student Portfolios Starting at ₹1000",
  description: "Get a modern, recruiter-friendly portfolio website designed just for students. Affordable plans starting at ₹1000 with hosting included. Perfect for B.Tech, MBA, and all students.",
  keywords: ["SparkCanvas", "student portfolio", "portfolio website", "B.Tech portfolio", "MBA portfolio", "student resume", "placement portfolio", "internship portfolio", "professional portfolio", "portfolio design", "student website"],
  authors: [{ name: "SparkCanvas Team" }],
  icons: {
    icon: "/sparkcanvas-logo.png",
  },
  openGraph: {
    title: "SparkCanvas – Professional Student Portfolios Starting at ₹1000",
    description: "Get a modern, recruiter-friendly portfolio website designed just for students. Affordable plans with hosting included.",
    url: "https://sparkcanvas.com",
    siteName: "SparkCanvas",
    type: "website",
    images: [
      {
        url: "/hero-mockup.png",
        width: 1440,
        height: 720,
        alt: "Professional Student Portfolio Website"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "SparkCanvas – Professional Student Portfolios Starting at ₹1000",
    description: "Get a modern, recruiter-friendly portfolio website designed just for students.",
    images: ["/hero-mockup.png"]
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
