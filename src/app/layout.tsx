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
  metadataBase: new URL(process.env.NODE_ENV === 'production' 
    ? 'https://nitishlinktree.vercel.app' 
    : 'http://localhost:3000'
  ),
  title: "Nitish Singh - LinkTree",
  description: "Passionate Web Developer | Open-Source Contributor | Building Interactive & Scalable Web Solutions with 50+ GitHub repositories",
  keywords: ["Nitish Singh", "Web Developer", "Portfolio", "Open Source", "React", "Next.js", "Full Stack", "MindSprint", "TechFix Pro"],
  authors: [{ name: "Nitish Singh" }],
  creator: "Nitish Singh",
  publisher: "Nitish Singh",
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
    other: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        url: "/favicon-32x32.png",
      },
    ],
  },
  openGraph: {
    title: "Nitish Singh - Developer LinkTree",
    description: "Passionate Web Developer with 50+ repositories | Open-Source Contributor | Full-Stack Solutions",
    url: "https://nitishlinktree.vercel.app",
    siteName: "Nitish Singh LinkTree",
    type: "website",
    images: [
      {
        url: "/icon.svg",
        width: 512,
        height: 512,
        alt: "Nitish Singh - Developer Tree Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nitish Singh - Developer LinkTree",
    description: "Passionate Web Developer | 50+ GitHub repositories | Open-Source Contributor",
    images: ["/icon.svg"],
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
