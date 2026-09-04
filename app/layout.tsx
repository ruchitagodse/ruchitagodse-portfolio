import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruchita Godse | Full Stack Developer",
  description:
    "Full Stack Developer building thoughtful, scalable digital products with React, Next.js, and modern web infrastructure.",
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
