import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruchita Godse | React & Next.js Developer",
  metadataBase: new URL("https://ruchitagodse-portfolio.vercel.app"),
  description:
    "Ruchita Godse is a Mumbai-based React and Next.js Developer building multi-tenant HRMS platforms, Firebase workflows, and business networking products supporting 600+ users.",
  applicationName: "Ruchita Godse Portfolio",
  authors: [{ name: "Ruchita Godse", url: "https://ruchitagodse-portfolio.vercel.app/" }],
  creator: "Ruchita Godse",
  publisher: "Ruchita Godse",
  keywords: [
    "Ruchita Godse",
    "React Developer",
    "Next.js Developer",
    "Frontend Engineer",
    "Mumbai Developer",
    "HRMS Platform",
    "Firebase",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Ruchita Godse | React & Next.js Developer",
    description:
      "Mumbai-based React and Next.js developer building multi-tenant HRMS platforms, Firebase workflows, and business networking products supporting 600+ users.",
    url: "https://ruchitagodse-portfolio.vercel.app/",
    siteName: "Ruchita Godse Portfolio",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "Ruchita Godse portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruchita Godse | React & Next.js Developer",
    description:
      "React and Next.js developer building multi-tenant HRMS, Firebase workflows, and business networking products for 600+ users.",
    images: ["/og.svg"],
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
