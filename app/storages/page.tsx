"use client";

import { useState } from "react";
import { storages } from "@/app/lib/data";
import StorageCard from "@/app/components/StorageCard";

const cities = ["Semua", "Jakarta", "Surabaya", "Bandung", "Medan"];
const tempRanges = ["Semua", "Beku (-20°C ke bawah)", "Dingin (-5°C s/d -20°C)", "Chiller (0°C s/d 5°C)"];

export default function StoragesPage() {
  const [selectedCity, setSelectedCity] = useState("Semua");
  const [selectedTemp, setSelectedTemp] = useState("Semua");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("rating");

  const filtered = storages
    .filter((s) => selectedCity === "Semua" || s.city === selectedCity)
    .filter((s) => !showAvailableOnly || s.available)
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price-asc") return a.pricePerDay - b.pricePerDay;
      if (sortBy === "price-desc") return b.pricePerDay - a.pricePerDay;
      return 0;
    });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Cari Cold Storage</h1>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Filter Sidebar */}
        <aside className="md:w-56 shrink-0">
          <div className="bg-white rounded-2xl shadow p-4 space-y-5 sticky top-20">
            <div>
              <p className="font-semibold text-gray-700 text-sm mb-2">Kota</p>
              <div className="space-y-1">
                {cities.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedCity(c)}
                    className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                      selectedCity === c
                        ? "bg-blue-600 text-white font-semibold"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-gray-700 text-sm mb-2">Rentang Suhu</p>
              <div className="space-y-1">
                {tempRanges.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTemp(t)}
                    className={`w-full text-left text-xs px-3 py-1.5 rounded-lg transition-colors ${
                      selectedTemp === t
                        ? "bg-blue-600 text-white font-semibold"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAvailableOnly}
                  onChange={(e) => setShowAvailableOnly(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
                <span className="text-sm text-gray-700">Tersedia Saja</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">
              <span className="font-semibold text-gray-800">{filtered.length}</span> cold storage ditemukan
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="rating">Rating Tertinggi</option>
              <option value="price-asc">Harga Termurah</option>
              <option value="price-desc">Harga Termahal</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl shadow p-12 text-center">
              <p className="text-4xl mb-3">🔍</p>
              <p className="text-gray-500">Tidak ada cold storage yang sesuai filter.</p>
              <button
                onClick={() => { setSelectedCity("Semua"); setShowAvailableOnly(false); }}
                className="mt-3 text-blue-600 text-sm font-medium hover:underline"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((s) => (
                <StorageCard key={s.id} storage={s} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
