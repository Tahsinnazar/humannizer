import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { NavBarClient } from "@/components/ui/navbar";
// import {
//   ClerkProvider,
// } from '@clerk/nextjs';

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Humanize AI text with the smartest AI humanizer",
  description: ".",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <ClerkProvider>

    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        {/* Global top navigation */}
        <NavBarClient />
        <div className="pt-20">
          {children}
        </div>
      </body>
    </html>
        // </ClerkProvider>
  );
}
