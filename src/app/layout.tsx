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
  title: "Nitish Singh - Links",
  description: "Passionate Web Developer | Open-Source Contributor | Building Interactive & Scalable Web Solutions",
  keywords: ["Nitish Singh", "Web Developer", "Portfolio", "Open Source", "React", "Next.js"],
  authors: [{ name: "Nitish Singh" }],
  creator: "Nitish Singh",
  publisher: "Nitish Singh",
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Nitish Singh - Links",
    description: "Passionate Web Developer | Open-Source Contributor",
    url: "https://nitish-links.vercel.app",
    siteName: "Nitish Singh Links",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nitish Singh - Links",
    description: "Passionate Web Developer | Open-Source Contributor",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
