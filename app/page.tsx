import Link from "next/link";
import { storages, formatPrice } from "@/app/lib/data";
import StorageCard from "@/app/components/StorageCard";

const cities = ["Jakarta", "Surabaya", "Bandung", "Medan", "Semarang", "Makassar"];
const categories = [
  { icon: "🐟", label: "Seafood & Ikan" },
  { icon: "🥩", label: "Daging & Unggas" },
  { icon: "💊", label: "Farmasi" },
  { icon: "🥦", label: "Sayur & Buah" },
  { icon: "🧊", label: "Produk Beku" },
  { icon: "🧪", label: "Bahan Kimia" },
];

export default function HomePage() {
  const featuredStorages = storages.filter((s) => s.available).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-linear-to-br from-blue-700 to-blue-500 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Sewa Cold Storage Mudah & Terpercaya
          </h1>
          <p className="text-blue-100 text-base md:text-lg mb-8">
            Temukan ribuan pilihan gudang pendingin di seluruh Indonesia.<br />
            Harga transparan, proses cepat, bayar via transfer Virtual Account.
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-2xl p-4 shadow-lg max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label className="text-xs text-gray-500 font-medium block mb-1 text-left">Kota / Lokasi</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
                  <option value="">Pilih Kota</option>
                  {cities.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="text-xs text-gray-500 font-medium block mb-1 text-left">Mulai Sewa</label>
                <input
                  type="date"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="shrink-0 self-end">
                <Link
                  href="/storages"
                  className="block bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors text-center"
                >
                  Cari
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b py-6">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
          {[
            { value: "500+", label: "Cold Storage" },
            { value: "20+", label: "Kota" },
            { value: "10.000+", label: "Pelanggan" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-blue-600">{s.value}</p>
              <p className="text-xs text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Kategori */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-xl font-bold text-gray-800 mb-5">Pilih Berdasarkan Kebutuhan</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.label}
              href="/storages"
              className="flex flex-col items-center bg-white rounded-xl p-4 shadow-sm hover:shadow-md hover:border-blue-300 border border-transparent transition-all text-center"
            >
              <span className="text-3xl mb-2">{cat.icon}</span>
              <span className="text-xs text-gray-600 font-medium leading-tight">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Storages */}
      <section className="max-w-5xl mx-auto px-4 pb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-800">Cold Storage Populer</h2>
          <Link href="/storages" className="text-blue-600 text-sm font-medium hover:underline">
            Lihat Semua →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {featuredStorages.map((s) => (
            <StorageCard key={s.id} storage={s} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-blue-50 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-8">Cara Sewa di ColdRent</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", icon: "🔍", title: "Cari Storage", desc: "Temukan cold storage sesuai lokasi & kebutuhan Anda" },
              { step: "2", icon: "📋", title: "Pilih & Pesan", desc: "Isi formulir pemesanan dengan detail yang diperlukan" },
              { step: "3", icon: "💳", title: "Bayar via VA", desc: "Transfer ke Virtual Account bank pilihan Anda" },
              { step: "4", icon: "✅", title: "Akses Storage", desc: "Dapatkan akses setelah pembayaran dikonfirmasi" },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center">
                <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl mb-3 shadow">
                  {item.icon}
                </div>
                <p className="font-bold text-gray-800 text-sm">{item.title}</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="bg-linear-to-r from-cyan-500 to-blue-600 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white">
          <div>
            <p className="text-xs font-semibold bg-white/20 inline-block px-2 py-0.5 rounded-full mb-2">PROMO SPESIAL</p>
            <h3 className="text-xl font-bold">Sewa Bulanan Hemat 15%</h3>
            <p className="text-blue-100 text-sm mt-1">Berlaku untuk semua cold storage. Gunakan kode: <strong>BULANAN15</strong></p>
          </div>
          <Link
            href="/storages"
            className="bg-white text-blue-600 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors whitespace-nowrap text-sm"
          >
            Klaim Promo
          </Link>
        </div>
      </section>
    </div>
  );
}
