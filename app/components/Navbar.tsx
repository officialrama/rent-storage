"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="text-2xl">❄️</span>
          <span>ColdRent</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/storages" className="hover:text-blue-200 transition-colors">
            Cari Storage
          </Link>
          <Link href="/orders" className="hover:text-blue-200 transition-colors">
            Pesanan Saya
          </Link>
          <Link href="/how-it-works" className="hover:text-blue-200 transition-colors">
            Cara Kerja
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/orders"
            className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-full text-sm hover:bg-blue-50 transition-colors"
          >
            Masuk
          </Link>
        </div>

        <button
          className="md:hidden p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <div className="w-6 h-0.5 bg-white mb-1"></div>
          <div className="w-6 h-0.5 bg-white mb-1"></div>
          <div className="w-6 h-0.5 bg-white"></div>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-blue-700 px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          <Link href="/storages" className="py-2 border-b border-blue-500" onClick={() => setMenuOpen(false)}>
            Cari Storage
          </Link>
          <Link href="/orders" className="py-2 border-b border-blue-500" onClick={() => setMenuOpen(false)}>
            Pesanan Saya
          </Link>
          <Link href="/how-it-works" className="py-2" onClick={() => setMenuOpen(false)}>
            Cara Kerja
          </Link>
        </div>
      )}
    </nav>
  );
}
