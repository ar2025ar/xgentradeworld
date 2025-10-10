// src/app/layout.js
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "XGenTradeWorld",
  description: "Signals, news, and market insights.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-blue-100">
        {/* Top nav */}
        <header className="border-b border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold">
              XGenTradeWorld
            </Link>
            <nav className="flex gap-6 text-sm text-blue-400">
              <Link href="/signals">Signals</Link>
              <Link href="/markets">Markets</Link>
              <Link href="/subscribe">Subscribe</Link>
            </nav>
          </div>
        </header>

        {/* Ad / announcement banner */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="mt-4 mb-6 h-16 rounded-lg border border-white/10 flex items-center justify-center text-xs uppercase tracking-wide text-gray-400">
            Ad / Announcement Banner (place your image or message here)
          </div>
        </div>

        {/* Page content */}
        <main className="max-w-6xl mx-auto px-6 pb-10">{children}</main>
      </body>
    </html>
  );
}

