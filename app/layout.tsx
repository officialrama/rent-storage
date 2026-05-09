import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ColdRent - Sewa Cold Storage Terpercaya",
  description: "Platform sewa cold storage dan gudang pendingin terlengkap di Indonesia. Temukan cold storage terbaik di kota Anda dengan harga terjangkau.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-gray-800 text-gray-300 text-sm py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-white font-bold text-lg mb-2">❄️ ColdRent</p>
              <p className="text-gray-400 text-xs leading-relaxed">
                Platform sewa cold storage terpercaya. Ribuan pilihan gudang pendingin di seluruh Indonesia.
              </p>
            </div>
            <div>
              <p className="font-semibold text-white mb-2">Tautan Cepat</p>
              <ul className="space-y-1 text-xs text-gray-400">
                <li><a href="/storages" className="hover:text-white">Cari Cold Storage</a></li>
                <li><a href="/how-it-works" className="hover:text-white">Cara Kerja</a></li>
                <li><a href="/orders" className="hover:text-white">Pesanan Saya</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white mb-2">Hubungi Kami</p>
              <ul className="space-y-1 text-xs text-gray-400">
                <li>📞 0800-1234-5678 (Gratis)</li>
                <li>✉️ support@coldrent.id</li>
                <li>💬 Live Chat 24 Jam</li>
              </ul>
            </div>
          </div>
          <div className="max-w-6xl mx-auto px-4 mt-6 pt-4 border-t border-gray-700 text-center text-xs text-gray-500">
            © 2026 ColdRent. Hak Cipta Dilindungi.
          </div>
        </footer>
      </body>
    </html>
  );
}
