import type { Metadata } from "next";
import Link from "next/link";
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
  title: "YDP - Cool Answer Page",
  description: "Main page shows everyone's answers; admin can manage question & answers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="w-full border-b border-black/[.08] dark:border-white/[.145] bg-white/60 dark:bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/40">
          <div className="mx-auto max-w-4xl px-5 py-4 flex items-center justify-between">
            <h1 className="text-lg font-semibold">YDP - Cool Answer Page</h1>
            <nav className="flex gap-4 text-sm">
              <Link className="hover:underline" href="/">Home</Link>
              <Link className="hover:underline" href="/admin">Back Office</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-5 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
