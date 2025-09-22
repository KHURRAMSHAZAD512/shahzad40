import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VIP Portfolio",
  description: "A stylish portfolio site with Next.js 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-5 shadow-lg">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-wide">🌟 My Portfolio</h1>
            <div className="space-x-6 text-lg font-medium">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-5xl mx-auto p-8">{children}</main>
      </body>
    </html>
  );
}
