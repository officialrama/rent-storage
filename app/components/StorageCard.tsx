import Link from "next/link";
import { Storage, formatPrice } from "@/app/lib/data";

const bgColors: Record<string, string> = {
  "warehouse-1": "bg-blue-100",
  "warehouse-2": "bg-cyan-100",
  "warehouse-3": "bg-indigo-100",
  "warehouse-4": "bg-sky-100",
  "warehouse-5": "bg-teal-100",
  "warehouse-6": "bg-blue-200",
};

export default function StorageCard({ storage }: { storage: Storage }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-md transition-shadow overflow-hidden flex flex-col">
      <div className={`h-40 flex items-center justify-center ${bgColors[storage.image] ?? "bg-blue-100"} relative`}>
        <span className="text-7xl">🏭</span>
        {!storage.available && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              PENUH
            </span>
          </div>
        )}
        {storage.available && (
          <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            Tersedia
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-base text-gray-900">{storage.name}</h3>
        <p className="text-xs text-gray-500 mt-1">{storage.location}</p>

        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-sm font-semibold text-gray-700">{storage.rating}</span>
          <span className="text-xs text-gray-400">({storage.reviewCount} ulasan)</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1">
          <span className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">
            ❄️ {storage.temperature}
          </span>
          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
            📦 {storage.capacity}
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100 flex items-end justify-between flex-1">
          <div>
            <p className="text-xs text-gray-400">Mulai dari</p>
            <p className="text-blue-600 font-bold text-base">{formatPrice(storage.pricePerDay)}</p>
            <p className="text-xs text-gray-400">/hari</p>
          </div>
          <Link
            href={`/storages/${storage.id}`}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              storage.available
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none"
            }`}
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </div>
  );
}
