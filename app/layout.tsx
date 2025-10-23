import type { Metadata } from "next";
import Link from "next/link";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "หน้าตอบคำถาม",
  description: "หน้าสำหรับตอบคำถาม :3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${notoSansThai.variable} antialiased font-sans`}>
        <header className="w-full border-b border-black/8 dark:border-white/[.145] bg-white/60 dark:bg-black/40 backdrop-blur supports-backdrop-filter:bg-white/60 dark:supports-backdrop-filter:bg-black/40">
          <div className="mx-auto max-w-4xl px-5 py-4 flex items-center justify-between">
            <h1 className="text-lg font-semibold">หน้าตอบคำถาม 😎</h1>
            <nav className="flex gap-4 text-sm">
              <Link className="hover:underline" href="/">หน้าแรก</Link>
              {/* <Link className="hover:underline" href="/admin">Back Office</Link> */}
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
