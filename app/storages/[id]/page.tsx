import Link from "next/link";
import { getStorageById, formatPrice, storages } from "@/app/lib/data";
import { notFound } from "next/navigation";
import StorageMap from "@/app/components/StorageMap";
import ChatWidget from "@/app/components/ChatWidget";

export function generateStaticParams() {
  return storages.map((s) => ({ id: s.id }));
}

const bgColors: Record<string, string> = {
  "warehouse-1": "bg-blue-100",
  "warehouse-2": "bg-cyan-100",
  "warehouse-3": "bg-indigo-100",
  "warehouse-4": "bg-sky-100",
  "warehouse-5": "bg-teal-100",
  "warehouse-6": "bg-blue-200",
};

export default async function StorageDetailPage(props: PageProps<"/storages/[id]">) {
  const { id } = await props.params;
  const storage = getStorageById(id);
  if (!storage) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <nav className="text-xs text-gray-500 mb-5">
        <Link href="/" className="hover:text-blue-600">Beranda</Link>
        <span className="mx-1">/</span>
        <Link href="/storages" className="hover:text-blue-600">Cold Storage</Link>
        <span className="mx-1">/</span>
        <span className="text-gray-800">{storage.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Detail */}
        <div className="md:col-span-2 space-y-5">
          {/* Image */}
          <div className={`rounded-2xl h-56 md:h-72 flex items-center justify-center ${bgColors[storage.image] ?? "bg-blue-100"}`}>
            <span className="text-8xl">🏭</span>
          </div>

          {/* Title & Rating */}
          <div className="bg-white rounded-2xl shadow p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h1 className="text-xl font-bold text-gray-900">{storage.name}</h1>
                <p className="text-sm text-gray-500 mt-1">📍 {storage.location}</p>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full shrink-0 ${storage.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                {storage.available ? "✓ Tersedia" : "✗ Penuh"}
              </span>
            </div>

            <div className="flex items-center gap-2 mt-3">
              <span className="text-yellow-400">★★★★★</span>
              <span className="font-bold text-gray-800">{storage.rating}</span>
              <span className="text-gray-400 text-sm">({storage.reviewCount} ulasan)</span>
            </div>

            <p className="mt-4 text-gray-600 text-sm leading-relaxed">{storage.description}</p>
          </div>

          {/* Spesifikasi */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold text-gray-800 mb-4">Spesifikasi</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Rentang Suhu</p>
                <p className="font-bold text-blue-700 mt-1">❄️ {storage.temperature}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Kapasitas</p>
                <p className="font-bold text-blue-700 mt-1">📦 {storage.capacity}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Kelembaban (Humidity)</p>
                <p className="font-bold text-blue-700 mt-1">💧 {storage.humidity.min}% – {storage.humidity.max}%</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Kelembaban Ideal</p>
                <p className="font-bold text-blue-700 mt-1">🎯 {storage.humidity.base}% RH</p>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <StorageMap
            lat={storage.coords.lat}
            lng={storage.coords.lng}
            name={storage.name}
            address={storage.location}
          />

          {/* Fasilitas */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold text-gray-800 mb-3">Fasilitas</h2>
            <div className="flex flex-wrap gap-2">
              {storage.features.map((f) => (
                <span key={f} className="bg-green-50 text-green-700 text-sm px-3 py-1 rounded-full border border-green-200">
                  ✓ {f}
                </span>
              ))}
            </div>
          </div>

          {/* Ulasan */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold text-gray-800 mb-4">Ulasan Pelanggan</h2>
            <div className="space-y-4">
              {[
                { name: "Budi S.", rating: 5, date: "2 minggu lalu", comment: "Cold storage sangat bersih dan suhu stabil. Staf profesional dan responsif." },
                { name: "Rina M.", rating: 4, date: "1 bulan lalu", comment: "Lokasi strategis, akses mudah. Harga sedikit lebih mahal tapi sepadan." },
              ].map((r, i) => (
                <div key={i} className="border-b last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-800">{r.name}</p>
                      <p className="text-xs text-gray-400">{r.date}</p>
                    </div>
                    <span className="ml-auto text-yellow-400 text-sm">{"★".repeat(r.rating)}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      <ChatWidget storageName={storage.name} adminName={storage.adminName} />

        {/* Right: Booking Box */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl shadow p-5 sticky top-20">
            <h2 className="font-bold text-gray-800 mb-4">Harga Sewa</h2>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-xl">
                <div>
                  <p className="text-xs text-gray-500">Per Hari</p>
                  <p className="font-bold text-blue-700 text-lg">{formatPrice(storage.pricePerDay)}</p>
                </div>
                <span className="text-blue-300 text-2xl">📅</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl">
                <div>
                  <p className="text-xs text-gray-500">Per Bulan</p>
                  <p className="font-bold text-green-700 text-lg">{formatPrice(storage.pricePerMonth)}</p>
                  <p className="text-xs text-green-600 font-medium">Hemat vs harian!</p>
                </div>
                <span className="text-green-300 text-2xl">📆</span>
              </div>
            </div>

            {storage.available ? (
              <Link
                href={`/booking?id=${storage.id}`}
                className="block w-full bg-blue-600 text-white text-center font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors"
              >
                Pesan Sekarang
              </Link>
            ) : (
              <button disabled className="block w-full bg-gray-200 text-gray-400 text-center font-bold py-3 rounded-xl cursor-not-allowed">
                Tidak Tersedia
              </button>
            )}

            <p className="text-xs text-gray-400 text-center mt-3">
              Pembayaran via Virtual Account BCA, BNI, Mandiri, BRI
            </p>

            <div className="mt-4 pt-4 border-t space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <span className="text-green-500">✓</span> Harga sudah termasuk pajak
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <span className="text-green-500">✓</span> Konfirmasi instan
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <span className="text-green-500">✓</span> Bantuan 24 jam
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
