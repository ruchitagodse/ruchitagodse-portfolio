import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "./site-config";

export const metadata: Metadata = {
  title: "Ruchita Godse | Frontend Developer",
  metadataBase: new URL(siteUrl),
  description:
    "Ruchita Godse is a Mumbai-based Frontend Developer with 2+ years of experience in React, Next.js, and TypeScript, building CRM, HRMS, community, and booking applications.",
  applicationName: "Ruchita Godse Portfolio",
  authors: [{ name: "Ruchita Godse", url: `${siteUrl}/` }],
  creator: "Ruchita Godse",
  publisher: "Ruchita Godse",
  keywords: [
    "Ruchita Godse",
    "React Developer",
    "Next.js Developer",
    "Frontend Developer",
    "Mumbai Developer",
    "HRMS Platform",
    "Firebase",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ruchita Godse | Frontend Developer",
    description:
      "Ruchita Godse is a Mumbai-based Frontend Developer with 2+ years of experience in React, Next.js, and TypeScript, building CRM, HRMS, community, and booking applications.",
    url: `${siteUrl}/`,
    siteName: "Ruchita Godse Portfolio",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Hi, I’m Ruchita. Frontend Developer working with React, Next.js, and TypeScript.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruchita Godse | Frontend Developer",
    description:
      "Ruchita Godse is a Mumbai-based Frontend Developer with 2+ years of experience in React, Next.js, and TypeScript, building CRM, HRMS, community, and booking applications.",
    images: [{
      url: "/og.png",
      alt: "Hi, I’m Ruchita. Frontend Developer working with React, Next.js, and TypeScript.",
    }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#0a0a0a]">{children}</body>
    </html>
  );
}
